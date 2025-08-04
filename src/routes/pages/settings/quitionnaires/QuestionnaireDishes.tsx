import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import SettingsPageLayout from '../../../../components/settings/SettingsPageLayout';
import {
  useGetDishesPreference,
  useUpdateDishesPreference,
} from '@/data/use-quituinniares';
import useAuthStore from '@/stores/use-auth-store';
import { toastNotification } from '@/lib/utils';

const dishes = [
  'Burger',
  'Cheese',
  'Curry',
  'Dim Sum',
  'Dumplings',
  'Falafel',
  'Fish',
  'Fried Chicken',
  'Fried Rice',
  'Kebab',
  'Noodles',
  'Pad Thai',
  'Paella',
  'Pasta',
  'Pho',
  'Pizza',
  'Ramen',
  'Roasts',
  'Salad',
  'Sandwich',
  'Sashimi',
  'Seafood',
  'Soup',
  'Steak',
  'Stir Fry',
  'Sushi',
  'Tacos',
] as const;

const schema = z.object(
  Object.fromEntries(dishes.map((dish) => [dish, z.number().min(0).max(100)]))
);

type FormValues = z.infer<typeof schema>;

const QuestionnaireDishes: React.FC = () => {
  const navigate = useNavigate();

  const { user } = useAuthStore();
  const { data: dishesPreference } = useGetDishesPreference();
  const { mutateAsync: updateDishesPreference, isPending } =
    useUpdateDishesPreference();

  const {
    control,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: Object.fromEntries(dishes.map((d) => [d, 0])),
  });

  const onSubmit = (data: FormValues) => {
    if (!user) {
      return;
    }

    try {
      Object.entries(data).forEach(([key, value]) => {
        if (dishesPreference?.[key] === value) {
          return;
        }

        updateDishesPreference({
          userId: user.userId,
          dishName: key,
          preferenceValue: value,
        });
      });
      toastNotification('Dishes preference updated successfully', 'success');
      navigate('/settings/questionnaire/personal');
    } catch (error) {
      toastNotification('Failed to update dishes preference', 'error');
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
    if (dishesPreference) {
      Object.entries(dishesPreference).forEach(([key, value]) => {
        setValue(key as (typeof dishes)[number], value);
      });
    }
  }, [dishesPreference, setValue]);

  return (
    <SettingsPageLayout activeTab="taste-preferences">
      <div className="flex justify-center mb-8">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => navigate(tabRoutes[tab])}
            className={`pb-4 px-4 text-sm font-medium ${
              'Dishes' === tab
                ? 'text-purple-600 border-b-2 border-purple-600'
                : 'text-gray-500'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="max-w-3xl mx-auto">
        <h2 className="text-xl text-gray-800 font-medium mb-8 text-center">
          Rate these dishes between 0–100 (leave blank if you haven't tried)
        </h2>
        <div className="space-y-4">
          {dishes.map((dish) => (
            <div key={dish} className="flex items-center">
              <label className="w-1/3 font-medium">{dish}</label>
              <div className="w-2/3 flex items-center">
                <Controller
                  name={dish}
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
              {errors[dish] && (
                <span className="text-red-500 text-sm ml-4">
                  {errors[dish]?.message}
                </span>
              )}
            </div>
          ))}
        </div>

        <div className="flex justify-between mt-10">
          <button
            type="button"
            onClick={() => navigate('/settings/questionnaire/cuisines')}
            className="text-purple-600"
          >
            Go Back
          </button>
          <button
            disabled={isPending}
            type="submit"
            className={`bg-purple-600 text-white rounded-full px-8 py-2 ${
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

export default QuestionnaireDishes;
