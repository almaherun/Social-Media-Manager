import React from 'react';

export type Page = 'dashboard' | 'create' | 'scheduling' | 'settings' | 'platformGuides';

export enum ContentType {
  POST = 'Post',
  IMAGE = 'Image',
  VIDEO = 'Video',
}

export enum ProjectStatus {
  COMPLETED = 'اكتمل',
  IN_PROGRESS = 'قيد التنفيذ',
  FAILED = 'فشل',
}

export interface Project {
  id: number;
  title: string;
  type: ContentType;
  status: ProjectStatus;
  createdAt: string;
}

export interface VideoGenerationStep {
  id: 'script' | 'images' | 'voiceover' | 'editing' | 'done';
  name: string;
}

export type SupportedApiKeyType = 'gemini' | 'groq' | 'openrouter' | 'huggingface' | 'deepseek' | 'glm4.5';

export interface ApiKey {
  id: string;
  provider: SupportedApiKeyType;
  value: string;
}

export type PlatformConnectionDetails = {
    [key: string]: string | undefined;
};

export type SocialAccountName = 'youtube' | 'twitter' | 'facebook' | 'instagram' | 'telegram' | 'tiktok';

export interface SocialAccount {
    id: SocialAccountName;
    name: string;
    icon: React.ReactNode;
    connected: boolean;
    credentials?: PlatformConnectionDetails;
}

export interface ScheduledPost {
    id: number;
    contentPreview: string;
    prompt?: string;
    useAutomationData?: boolean;
    platforms: string[];
    type: ContentType;
    scheduledAt: string;
    status: 'Scheduled' | 'Published' | 'Failed';
    imageModel?: SupportedApiKeyType;
    textModel?: SupportedApiKeyType;
}

export interface Stat {
    value: string;
    label: string;
    change: string;
    changeType: 'increase' | 'decrease';
}

export interface DashboardStats {
    followers: Stat;
    interactions: Stat;
    views: Stat;
    posts: Stat;
}

export interface ConnectedAccount {
    id: SocialAccountName;
    name: string;
    connected: boolean;
    followers?: string;
}

export type VideoType = 'image-slideshow' | 'animated-images' | 'compiled-videos';

// FIX: Add ContentIdea interface for the ideas library.
export interface ContentIdea {
    id: string;
    category: string;
    prompt: string;
}
