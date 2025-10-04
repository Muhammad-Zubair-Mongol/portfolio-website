'use client';

import { collection, addDoc, getFirestore } from 'firebase/firestore';
import { getFirebaseApp } from '@/firebase';
import { getAuth } from 'firebase/auth';

// Client-side project creation
export async function addProjectClient(data: {
  title: string;
  description: string;
  imageUrl: string;
  tags: string;
}) {
  const auth = getAuth(getFirebaseApp());
  const firestore = getFirestore(getFirebaseApp());
  const currentUser = auth.currentUser;

  if (!currentUser) {
    throw new Error('You must be logged in to add a project');
  }

  const projectsCollection = collection(firestore, 'projects');
  
  const projectData = {
    ...data,
    tags: data.tags.split(',').map(tag => tag.trim()),
    members: [currentUser.uid],
    createdAt: new Date(),
  };

  await addDoc(projectsCollection, projectData);
  return { success: true, message: `Project "${data.title}" has been added.` };
}

// AI features would require direct API integration
// For now, returning placeholder responses
export async function generateStudyGuideClient(topic: string) {
  // This would call Gemini API directly from client
  // For Spark plan, you'd need to use client-side API calls
  return {
    success: false,
    message: 'AI features require API configuration. Please set up your Gemini API key.',
    data: null
  };
}

export async function generateCopilotResponseClient(query: string) {
  // This would call Gemini API directly from client
  return {
    success: false,
    message: 'AI features require API configuration. Please set up your Gemini API key.',
    data: null
  };
}