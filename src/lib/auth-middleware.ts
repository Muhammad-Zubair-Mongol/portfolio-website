/**
 * Authentication middleware for Next.js routes
 * Provides authentication checks and user session management
 */

import { NextRequest, NextResponse } from 'next/server';
import { getAuth } from 'firebase/auth';
import { getFirebaseApp } from '@/firebase';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

export interface AuthContext {
  user: any; // Firebase User object
  userId: string;
  email: string;
  displayName: string | null;
  emailVerified: boolean;
}

export interface AuthMiddlewareResult {
  authenticated: boolean;
  user?: AuthContext;
  error?: string;
  redirectTo?: string;
}

/**
 * Extract authentication token from request
 */
function extractAuthToken(request: NextRequest): string | null {
  // Check Authorization header
  const authHeader = request.headers.get('authorization');
  if (authHeader?.startsWith('Bearer ')) {
    return authHeader.substring(7);
  }

  // Check cookies for session token
  const sessionCookie = request.cookies.get('__session')?.value;
  if (sessionCookie) {
    return sessionCookie;
  }

  return null;
}

/**
 * Verify user authentication
 */
export async function verifyAuthentication(request: NextRequest): Promise<AuthMiddlewareResult> {
  try {
    const auth = getAuth(getFirebaseApp());
    const token = extractAuthToken(request);

    if (!token) {
      return {
        authenticated: false,
        error: 'No authentication token provided',
        redirectTo: '/login',
      };
    }

    // In a real implementation, you'd verify the token with Firebase Admin SDK
    // For now, we'll use the client-side auth state
    // In production, use Firebase Admin SDK to verify tokens server-side

    return {
      authenticated: false,
      error: 'Token verification not implemented in demo',
      redirectTo: '/login',
    };
  } catch (error) {
    console.error('Authentication verification failed:', error);
    const permissionError = new FirestorePermissionError({
      path: request.nextUrl.pathname,
      operation: 'get',
      requestResourceData: { error: error instanceof Error ? error.message : 'Unknown auth error' },
    });
    errorEmitter.emit('permission-error', permissionError);

    return {
      authenticated: false,
      error: 'Authentication verification failed',
      redirectTo: '/login',
    };
  }
}

/**
 * Middleware function for protected routes
 */
export async function withAuth(
  request: NextRequest,
  handler: (context: AuthContext) => Promise<NextResponse> | NextResponse
): Promise<NextResponse> {
  const authResult = await verifyAuthentication(request);

  if (!authResult.authenticated) {
    // Redirect to login page with return URL
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', request.nextUrl.pathname);

    return NextResponse.redirect(loginUrl);
  }

  if (!authResult.user) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  try {
    return await handler(authResult.user);
  } catch (error) {
    console.error('Authenticated handler error:', error);
    const permissionError = new FirestorePermissionError({
      path: request.nextUrl.pathname,
      operation: 'get',
      requestResourceData: {
        error: error instanceof Error ? error.message : 'Unknown handler error',
        userId: authResult.user.userId
      },
    });
    errorEmitter.emit('permission-error', permissionError);

    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

/**
 * Higher-order function for API routes that require authentication
 */
export function requireAuth(handler: (context: AuthContext, request: NextRequest) => Promise<NextResponse>) {
  return async (request: NextRequest): Promise<NextResponse> => {
    return withAuth(request, (context) => handler(context, request));
  };
}

/**
 * Check if user has required role/permission
 */
export async function requireRole(
  request: NextRequest,
  requiredRole: string,
  handler: (context: AuthContext) => Promise<NextResponse>
): Promise<NextResponse> {
  return withAuth(request, async (context) => {
    // In a real app, you'd check user roles from Firestore or your auth system
    // For now, we'll implement a basic check

    const userRoles = context.user.role || 'user'; // Default role

    if (userRoles !== requiredRole) {
      return NextResponse.json(
        { error: 'Insufficient permissions' },
        { status: 403 }
      );
    }

    return handler(context);
  });
}

/**
 * Optional authentication - provides user context if available
 */
export async function withOptionalAuth(
  request: NextRequest,
  handler: (context: AuthContext | null) => Promise<NextResponse>
): Promise<NextResponse> {
  const authResult = await verifyAuthentication(request);

  if (authResult.authenticated && authResult.user) {
    return handler(authResult.user);
  }

  return handler(null);
}