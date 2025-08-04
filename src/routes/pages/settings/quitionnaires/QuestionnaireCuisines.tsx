import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import SettingsPageLayout from '../../../../components/settings/SettingsPageLayout';
import {
  useGetCuisinesPreference,
  useUpdateCuisinesPreference,
} from '@/data/use-quituinniares';
import useAuthStore from '@/stores/use-auth-store';
import { toastNotification } from '@/lib/utils';

const cuisines = [
  'American',
  'Argentinian',
  'Barbeque (bbq)',
  'British',
  'Caribbean',
  'Chinese',
  'Ethiopian',
  'French',
  'German',
  'Greek',
  'Indian',
  'Italian',
  'Korean',
  'Latin American',
  'Lebanese',
  'Malaysian',
  'Mexican',
  'Middle Eastern',
  'Nigerian',
  'Pakistani',
  'Polish',
  'Portuguese',
  'Spanish',
  'Russian',
  'Thai',
  'Turkish',
  'Vietnamese',
] as const;

const schema = z.object(
  Object.fromEntries(
    cuisines.map((cuisine) => [cuisine, z.number().min(0).max(100)])
  )
);

type FormValues = z.infer<typeof schema>;

const QuestionnaireCuisines: React.FC = () => {
  const navigate = useNavigate();

  const { user } = useAuthStore();
  const { data: cuisinesPreference } = useGetCuisinesPreference();
  const { mutateAsync: updateCuisinesPreference, isPending } =
    useUpdateCuisinesPreference();

  const {
    control,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: Object.fromEntries(cuisines.map((c) => [c, 0])),
  });

  const onSubmit = (data: FormValues) => {
    if (!user) {
      return;
    }

    try {
      Object.entries(data).forEach(([key, value]) => {
        if (cuisinesPreference?.[key] === value) {
          return;
        }

        updateCuisinesPreference({
          userId: user.userId,
          cuisineName: key,
          preferenceValue: value,
        });
      });
      toastNotification('Cuisines preference updated successfully', 'success');
      navigate('/settings/questionnaire/dishes');
    } catch (error) {
      toastNotification('Failed to update cuisines preference', 'error');
      console.error(error);
    }
  };

  const tabs = ['Cuisines', 'Dishes', 'Personal'] as const;
  type TabType = (typeof tabs)[number];

  const tabRoutes: Record<TabType, string> = {
    Cuisines: '/settings/questionnaire/cuisines',
    Dishes: '/settings/questionnaire/dishes',
    Personal: '/settings/questionnaire/personal',
  };

  useEffect(() => {
    if (cuisinesPreference) {
      Object.entries(cuisinesPreference).forEach(([key, value]) => {
        setValue(key, value);
      });
    }
  }, [cuisinesPreference, setValue]);

  return (
    <SettingsPageLayout activeTab="taste-preferences">
      <div className="flex justify-center mb-8">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => navigate(tabRoutes[tab])}
            className={`pb-4 px-4 text-sm font-medium ${
              'Cuisines' === tab
                ? 'text-purple-600 border-b-2 border-purple-600'
                : 'text-gray-500'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="max-w-3xl mx-auto">
        <div className="space-y-4">
          {cuisines.map((cuisine) => (
            <div key={cuisine} className="flex items-center">
              <label className="w-1/3 font-medium">{cuisine}</label>
              <div className="w-2/3 flex items-center">
                <Controller
                  name={cuisine}
                  control={control}
                  render={({ field }) => (
                    <>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        {...field}
                        onChange={(e) =>
                          field.onChange(parseInt(e.target.value, 10))
                        }
                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                      />
                      {field.value > 0 && (
                        <div className="ml-2 w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center text-white text-xs">
                          {field.value}
                        </div>
                      )}
                    </>
                  )}
                />
              </div>
              {errors[cuisine] && (
                <span className="text-red-500 text-sm ml-4">
                  {errors[cuisine]?.message}
                </span>
              )}
            </div>
          ))}
        </div>

        <div className="mt-8 flex justify-end">
          <button
            disabled={isPending}
            type="submit"
            className={`bg-purple-600 text-white rounded-full px-8 py-3 font-medium ${
              isPending ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            {isPending ? 'Updating...' : 'Next'}
          </button>
        </div>
      </form>
    </SettingsPageLayout>
  );
};

export default QuestionnaireCuisines;
