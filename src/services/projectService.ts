// src/services/projectService.ts
import { db } from '@/lib/firebase';
import {
  collection,
  addDoc,
  getDocs,
  getDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  orderBy,
  Timestamp,
} from 'firebase/firestore';
import { Project, ProjectInput } from '@/types';

const COLLECTION = 'projects';

export const projectService = {
  async addProject(project: ProjectInput): Promise<string> {
    try {
      const docRef = await addDoc(collection(db, COLLECTION), {
        ...project,
        createdAt: Timestamp.now(),
      });
      return docRef.id;
    } catch (error) {
      console.error('Error adding project:', error);
      throw error;
    }
  },

  async getProjects(): Promise<Project[]> {
    try {
      const q = query(collection(db, COLLECTION), orderBy('createdAt', 'desc'));
      const snapshot = await getDocs(q);
      return snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt?.toDate?.() || new Date(),
      })) as Project[];
    } catch (error) {
      console.error('Error getting projects:', error);
      return [];
    }
  },

  async updateProject(id: string, project: Partial<ProjectInput>): Promise<void> {
    try {
      await updateDoc(doc(db, COLLECTION, id), project);
    } catch (error) {
      console.error('Error updating project:', error);
      throw error;
    }
  },

  async deleteProject(id: string): Promise<void> {
    try {
      await deleteDoc(doc(db, COLLECTION, id));
    } catch (error) {
      console.error('Error deleting project:', error);
      throw error;
    }
  },

  async getProject(id: string): Promise<Project | null> {
    try {
      const docRef = doc(db, COLLECTION, id);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        const data = docSnap.data();
        return {
          id: docSnap.id,
          ...data,
          createdAt: data.createdAt?.toDate?.() || new Date(),
        } as Project;
      }
      return null;
    } catch (error) {
      console.error('Error getting project:', error);
      return null;
    }
  },
};