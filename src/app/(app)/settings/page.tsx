'use client';

import { useState } from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { Input } from '@/components/ui/input';
import { 
  User, 
  Bell, 
  Shield, 
  Palette, 
  Globe, 
  Camera,
  Save,
  Edit3,
  ChevronRight
} from 'lucide-react';

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('profile');
  const [isEditing, setIsEditing] = useState(false);

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'privacy', label: 'Privacy', icon: Shield },
    { id: 'appearance', label: 'Appearance', icon: Palette },
    { id: 'language', label: 'Language', icon: Globe }
  ];

  const settingsSections = {
    profile: [
      {
        title: 'Personal Information',
        items: [
          { label: 'Full Name', value: 'Jane Smith', type: 'text' },
          { label: 'Username', value: 'foodie_jane', type: 'text' },
          { label: 'Email', value: 'jane@example.com', type: 'email' },
          { label: 'Phone', value: '+44 123 456 7890', type: 'tel' },
          { label: 'Location', value: 'London, UK', type: 'text' },
          { label: 'Bio', value: 'Food enthusiast and restaurant reviewer. Love exploring new cuisines!', type: 'textarea' }
        ]
      }
    ],
    notifications: [
      {
        title: 'Push Notifications',
        items: [
          { label: 'New Followers', value: true, type: 'toggle' },
          { label: 'Likes and Comments', value: true, type: 'toggle' },
          { label: 'Restaurant Updates', value: false, type: 'toggle' },
          { label: 'New Posts from Following', value: true, type: 'toggle' }
        ]
      },
      {
        title: 'Email Notifications',
        items: [
          { label: 'Weekly Digest', value: true, type: 'toggle' },
          { label: 'Marketing Emails', value: false, type: 'toggle' },
          { label: 'Security Alerts', value: true, type: 'toggle' }
        ]
      }
    ],
    privacy: [
      {
        title: 'Profile Privacy',
        items: [
          { label: 'Public Profile', value: true, type: 'toggle' },
          { label: 'Show Email', value: false, type: 'toggle' },
          { label: 'Show Phone', value: false, type: 'toggle' }
        ]
      },
      {
        title: 'Content Privacy',
        items: [
          { label: 'Allow Comments', value: true, type: 'toggle' },
          { label: 'Allow Reposts', value: true, type: 'toggle' },
          { label: 'Show Location in Posts', value: true, type: 'toggle' }
        ]
      }
    ],
    appearance: [
      {
        title: 'Theme',
        items: [
          { label: 'Light Mode', value: true, type: 'radio', name: 'theme' },
          { label: 'Dark Mode', value: false, type: 'radio', name: 'theme' },
          { label: 'System Default', value: false, type: 'radio', name: 'theme' }
        ]
      },
      {
        title: 'Display',
        items: [
          { label: 'Compact Posts', value: false, type: 'toggle' },
          { label: 'Show Timestamps', value: true, type: 'toggle' },
          { label: 'Auto-play Videos', value: true, type: 'toggle' }
        ]
      }
    ],
    language: [
      {
        title: 'Language & Region',
        items: [
          { label: 'Language', value: 'English', type: 'select', options: ['English', 'Spanish', 'French', 'German'] },
          { label: 'Region', value: 'United Kingdom', type: 'select', options: ['United Kingdom', 'United States', 'Canada', 'Australia'] },
          { label: 'Time Zone', value: 'GMT+0', type: 'select', options: ['GMT+0', 'GMT+1', 'GMT-5', 'GMT+8'] }
        ]
      }
    ]
  };

  const renderSettingItem = (item: any) => {
    switch (item.type) {
      case 'text':
      case 'email':
      case 'tel':
        return (
          <div className="flex items-center justify-between py-3">
            <span className="text-contentPrimary">{item.label}</span>
            {isEditing ? (
              <Input
                type={item.type}
                defaultValue={item.value}
                className="w-48"
              />
            ) : (
              <span className="text-contentSecondary">{item.value}</span>
            )}
          </div>
        );
      
      case 'textarea':
        return (
          <div className="py-3">
            <span className="text-contentPrimary block mb-2">{item.label}</span>
            {isEditing ? (
              <textarea
                defaultValue={item.value}
                className="w-full p-2 border border-gray-300 rounded-md resize-none"
                rows={3}
              />
            ) : (
              <p className="text-contentSecondary">{item.value}</p>
            )}
          </div>
        );
      
      case 'toggle':
        return (
          <div className="flex items-center justify-between py-3">
            <span className="text-contentPrimary">{item.label}</span>
            <button
              className={`w-12 h-6 rounded-full transition-colors ${
                item.value ? 'bg-purpleKulaa' : 'bg-gray-300'
              }`}
            >
              <div
                className={`w-5 h-5 bg-white rounded-full transition-transform ${
                  item.value ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        );
      
      case 'radio':
        return (
          <div className="flex items-center justify-between py-3">
            <span className="text-contentPrimary">{item.label}</span>
            <input
              type="radio"
              name={item.name}
              checked={item.value}
              className="text-purpleKulaa"
            />
          </div>
        );
      
      case 'select':
        return (
          <div className="flex items-center justify-between py-3">
            <span className="text-contentPrimary">{item.label}</span>
            <select
              defaultValue={item.value}
              className="border border-gray-300 rounded-md px-2 py-1"
            >
              {item.options?.map((option: string) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex gap-8">
          {/* Sidebar */}
          <div className="w-64 flex-shrink-0">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-xl font-bold text-contentPrimary mb-6">Settings</h2>
              <nav className="space-y-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                      activeTab === tab.id
                        ? 'bg-purpleKulaa text-white'
                        : 'text-contentSecondary hover:bg-gray-100'
                    }`}
                  >
                    <tab.icon className="w-5 h-5" />
                    <span>{tab.label}</span>
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold text-contentPrimary capitalize">
                  {activeTab} Settings
                </h1>
                {activeTab === 'profile' && (
                  <div className="flex space-x-2">
                    {isEditing ? (
                      <>
                        <Button
                          variant="plain"
                          onClick={() => setIsEditing(false)}
                        >
                          Cancel
                        </Button>
                        <Button
                          variant="default"
                          onClick={() => setIsEditing(false)}
                          className="flex items-center space-x-2"
                        >
                          <Save className="w-4 h-4" />
                          <span>Save</span>
                        </Button>
                      </>
                    ) : (
                      <Button
                        variant="default"
                        onClick={() => setIsEditing(true)}
                        className="flex items-center space-x-2"
                      >
                        <Edit3 className="w-4 h-4" />
                        <span>Edit</span>
                      </Button>
                    )}
                  </div>
                )}
              </div>

              {/* Profile Picture Section */}
              {activeTab === 'profile' && (
                <div className="mb-8">
                  <div className="flex items-center space-x-4">
                    <div className="relative">
                      <img
                        src="/avatars/Jaz.jpg"
                        alt="Profile"
                        className="w-20 h-20 rounded-full object-cover"
                      />
                      {isEditing && (
                        <button className="absolute bottom-0 right-0 bg-purpleKulaa text-white p-2 rounded-full hover:bg-purple-600 transition-colors">
                          <Camera className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                    <div>
                      <h3 className="font-semibold text-contentPrimary">Profile Picture</h3>
                      <p className="text-sm text-contentSecondary">
                        {isEditing ? 'Click the camera icon to change your profile picture' : 'Your profile picture is visible to all users'}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Settings Sections */}
              {settingsSections[activeTab as keyof typeof settingsSections]?.map((section, index) => (
                <div key={index} className="mb-8">
                  <h3 className="text-lg font-semibold text-contentPrimary mb-4">
                    {section.title}
                  </h3>
                  <div className="space-y-1 border border-gray-200 rounded-lg">
                    {section.items.map((item, itemIndex) => (
                      <div
                        key={itemIndex}
                        className={`px-4 ${
                          itemIndex !== section.items.length - 1 ? 'border-b border-gray-200' : ''
                        }`}
                      >
                        {renderSettingItem(item)}
                      </div>
                    ))}
                  </div>
                </div>
              ))}

              {/* Danger Zone */}
              {activeTab === 'privacy' && (
                <div className="border-t border-gray-200 pt-8">
                  <h3 className="text-lg font-semibold text-red-600 mb-4">Danger Zone</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 border border-red-200 rounded-lg bg-red-50">
                      <div>
                        <h4 className="font-semibold text-red-800">Delete Account</h4>
                        <p className="text-sm text-red-600">
                          Permanently delete your account and all associated data
                        </p>
                      </div>
                      <Button variant="plain" className="text-red-600 hover:bg-red-100">
                        Delete Account
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 