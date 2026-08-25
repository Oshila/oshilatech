// src/app/(routes)/admin/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { projectService } from '@/services/projectService';
import { Project, ProjectInput } from '@/types';

export default function AdminPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [formData, setFormData] = useState<ProjectInput>({
    title: '',
    description: '',
    tech: [],
    imageUrl: '',
    link: '',
    featured: false,
  });
  const [techInput, setTechInput] = useState('');

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await projectService.getProjects();
      setProjects(data);
    } catch (error) {
      console.error('Error loading projects:', error);
      setError('Failed to load projects. Please check your Firebase configuration.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setError(null);
      if (editingProject) {
        await projectService.updateProject(editingProject.id!, formData);
      } else {
        await projectService.addProject(formData);
      }
      resetForm();
      await loadProjects();
      alert(editingProject ? 'Project updated successfully!' : 'Project added successfully!');
    } catch (error) {
      console.error('Error saving project:', error);
      setError('Failed to save project. Please try again.');
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this project?')) {
      try {
        setError(null);
        await projectService.deleteProject(id);
        await loadProjects();
        alert('Project deleted successfully!');
      } catch (error) {
        console.error('Error deleting project:', error);
        setError('Failed to delete project. Please try again.');
      }
    }
  };

  const handleEdit = (project: Project) => {
    setEditingProject(project);
    setFormData({
      title: project.title,
      description: project.description,
      tech: project.tech,
      imageUrl: project.imageUrl || '',
      link: project.link || '',
      featured: project.featured || false,
    });
    setTechInput(project.tech.join(', '));
  };

  const resetForm = () => {
    setEditingProject(null);
    setFormData({
      title: '',
      description: '',
      tech: [],
      imageUrl: '',
      link: '',
      featured: false,
    });
    setTechInput('');
    setError(null);
  };

  const handleTechChange = (value: string) => {
    setTechInput(value);
    setFormData({
      ...formData,
      tech: value.split(',').map(t => t.trim()).filter(Boolean),
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#030712] flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-400">Loading projects...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#030712] p-4 sm:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
          <h1 className="text-3xl font-bold text-white">Admin Panel</h1>
          <div className="flex gap-3">
            <button
              onClick={loadProjects}
              className="px-4 py-2 glass text-white rounded-lg hover:bg-white/5 transition-colors text-sm"
            >
              Refresh
            </button>
            <button
              onClick={resetForm}
              className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-lg hover:opacity-90 transition-opacity text-sm"
            >
              + Add New Project
            </button>
          </div>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-lg mb-6">
            {error}
          </div>
        )}

        {/* Form */}
        <div className="glass p-6 rounded-2xl mb-8">
          <h2 className="text-xl font-bold text-white mb-4">
            {editingProject ? '✎ Edit Project' : '✦ New Project'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm text-gray-300 mb-1">Project Title *</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:border-cyan-500 focus:outline-none"
                required
                placeholder="My Awesome Project"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-300 mb-1">Description *</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:border-cyan-500 focus:outline-none"
                rows={3}
                required
                placeholder="A brief description of your project..."
              />
            </div>

            <div>
              <label className="block text-sm text-gray-300 mb-1">Technologies (comma separated) *</label>
              <input
                type="text"
                value={techInput}
                onChange={(e) => handleTechChange(e.target.value)}
                className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:border-cyan-500 focus:outline-none"
                placeholder="React, Next.js, Firebase, Tailwind CSS"
                required
              />
            </div>

            <div>
              <label className="block text-sm text-gray-300 mb-1">Live Project URL *</label>
              <input
                type="url"
                value={formData.link}
                onChange={(e) => setFormData({ ...formData, link: e.target.value })}
                className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:border-cyan-500 focus:outline-none"
                placeholder="https://example.com"
                required
              />
            </div>

            <div>
              <label className="block text-sm text-gray-300 mb-1">Image URL (optional - leave empty for auto-screenshot)</label>
              <input
                type="url"
                value={formData.imageUrl}
                onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:border-cyan-500 focus:outline-none"
                placeholder="https://example.com/image.jpg"
              />
              <p className="text-xs text-gray-500 mt-1">
                Leave empty to use website screenshot service. We'll automatically fetch a screenshot of your site.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={formData.featured}
                onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                className="w-4 h-4"
                id="featured"
              />
              <label htmlFor="featured" className="text-sm text-gray-300">
                Featured Project (shown on homepage)
              </label>
            </div>

            <div className="flex gap-4 pt-2">
              <button
                type="submit"
                className="px-6 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-lg hover:opacity-90 transition-opacity"
              >
                {editingProject ? 'Update Project' : 'Add Project'}
              </button>
              {editingProject && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-6 py-2 glass text-white rounded-lg hover:bg-white/10 transition-colors"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Projects List */}
        {projects.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-400">No projects yet. Add your first project above!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {projects.map((project) => (
              <div key={project.id} className="glass p-6 rounded-2xl flex flex-wrap gap-4">
                {/* Preview Image */}
                <div className="w-32 h-32 rounded-lg overflow-hidden flex-shrink-0 bg-gradient-to-br from-cyan-500/10 to-blue-500/10">
                  {project.imageUrl ? (
                    <img 
                      src={project.imageUrl} 
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-600 text-sm">
                      No image
                    </div>
                  )}
                </div>

                {/* Project Info */}
                <div className="flex-1 min-w-[200px]">
                  <div className="flex flex-wrap items-start gap-2 mb-1">
                    <h3 className="text-lg font-bold text-white">{project.title}</h3>
                    {project.featured && (
                      <span className="px-2 py-0.5 text-xs bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-400 rounded-full border border-cyan-500/20">
                        Featured
                      </span>
                    )}
                  </div>
                  <p className="text-gray-400 text-sm line-clamp-2">{project.description}</p>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {project.tech.slice(0, 4).map((tech) => (
                      <span key={tech} className="px-2 py-0.5 text-xs glass rounded-full border border-white/5">
                        {tech}
                      </span>
                    ))}
                    {project.tech.length > 4 && (
                      <span className="px-2 py-0.5 text-xs text-gray-500">
                        +{project.tech.length - 4}
                      </span>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-start gap-2">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1 text-sm text-cyan-400 hover:text-cyan-300 transition-colors"
                  >
                    Visit
                  </a>
                  <button
                    onClick={() => handleEdit(project)}
                    className="px-3 py-1 text-sm bg-blue-500/20 text-blue-400 rounded-lg hover:bg-blue-500/30 transition-colors"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(project.id!)}
                    className="px-3 py-1 text-sm bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-colors"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}