import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import SliderQuestion from '../../../../components/settings/questionnaire/SliderQuestion';
import SettingsPageLayout from '../../../../components/settings/SettingsPageLayout';
import AsyncSelect from 'react-select/async';
import {
  FoodTag,
  filterCuisines,
  filterDishes,
  filterIngredients,
} from '../../../../data/foodPreferences';
import {
  useGetPersonalPreference,
  useUpdatePersonalPreference,
} from '@/data/use-quituinniares';
import { CSSObjectWithLabel } from 'react-select';
import { toastNotification } from '@/lib/utils';
import useAuthStore from '@/stores/use-auth-store';

const personalItems = [
  {
    label: 'How often do you like to try new food?',
    key: 'tryNewFoodFrequency',
    description: 'Never → Always',
  },
  {
    label: 'How likely are you to eat healthy food?',
    key: 'eatHealthyFoodLikelihood',
    description: 'Never → Always',
  },
  {
    label: 'How often do you dine out?',
    key: 'dineOutFrequency',
    description: 'Never → Weekly → Daily',
  },
  {
    label: 'How often do you order take out?',
    key: 'takeoutFrequency',
    description: 'Never → Weekly → Daily',
  },
] as const;

const questionnairePersonalSchema = z.object({
  favouriteCuisines: z.array(z.any()).optional(),
  favouriteDishes: z.array(z.any()).optional(),
  loveIngredients: z.array(z.any()).optional(),
  hateIngredients: z.array(z.any()).optional(),
  tryNewFoodFrequency: z.number().min(0).max(100),
  eatHealthyFoodLikelihood: z.number().min(0).max(100),
  dineOutFrequency: z.number().min(0).max(100),
  takeoutFrequency: z.number().min(0).max(100),
  dietaryPreferences: z.array(z.string()).optional(),
  allergies: z.array(z.string()).optional(),
});

type QuestionnairePersonalFormValues = z.infer<
  typeof questionnairePersonalSchema
>;

const QuestionnairePersonal: React.FC = () => {
  const [activeTab] = useState('Personal');
  const navigate = useNavigate();

  const { user } = useAuthStore();
  const { data: personalPreference } = useGetPersonalPreference();
  const { mutateAsync: updatePersonalPreference, isPending } =
    useUpdatePersonalPreference();

  console.log(personalPreference);

  const {
    control,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<QuestionnairePersonalFormValues>({
    resolver: zodResolver(questionnairePersonalSchema),
    defaultValues: {
      favouriteCuisines: [],
      favouriteDishes: [],
      loveIngredients: [],
      hateIngredients: [],
      tryNewFoodFrequency: 0,
      eatHealthyFoodLikelihood: 0,
      dineOutFrequency: 0,
      takeoutFrequency: 0,
      dietaryPreferences: [],
      allergies: [],
    },
  });

  const dietaryPreferencesValue = watch('dietaryPreferences');
  const allergiesValue = watch('allergies');

  useEffect(() => {
    if (personalPreference) {
      const mapToSelectOptions = (items: string[]) =>
        items.map((item) => ({ name: item, id: item }));

      setValue(
        'favouriteCuisines',
        mapToSelectOptions(personalPreference.favouriteCuisine)
      );
      setValue(
        'favouriteDishes',
        mapToSelectOptions(personalPreference.favouriteDish)
      );
      setValue(
        'loveIngredients',
        mapToSelectOptions(personalPreference.likedIngredients)
      );
      setValue(
        'hateIngredients',
        mapToSelectOptions(personalPreference.dislikedIngredients)
      );

      setValue('tryNewFoodFrequency', +personalPreference.tryNewFoodFrequency);
      setValue(
        'eatHealthyFoodLikelihood',
        +personalPreference.eatHealthyFoodLikelihood
      );
      setValue('dineOutFrequency', +personalPreference.dineOutFrequency);
      setValue('takeoutFrequency', +personalPreference.takeoutFrequency);

      const getTrueKeys = (
        obj:
          | typeof personalPreference.dietaryPreferences
          | typeof personalPreference.foodAllergies
      ): string[] => {
        return Object.keys(obj).filter((key) => obj[key as keyof typeof obj]);
      };

      setValue(
        'dietaryPreferences',
        getTrueKeys(personalPreference.dietaryPreferences)
      );
      setValue('allergies', getTrueKeys(personalPreference.foodAllergies));
    }
  }, [personalPreference, setValue]);

  const onSubmit = async (data: QuestionnairePersonalFormValues) => {
    console.log('Form Data:', data);

    if (!user) {
      return;
    }

    try {
      await updatePersonalPreference({
        userId: user.userId,
        favouriteCuisine:
          data.favouriteCuisines?.map((cuisine) => cuisine.name) || [],
        favouriteDish: data.favouriteDishes?.map((dish) => dish.name) || [],
        likedIngredients:
          data.loveIngredients?.map((ingredient) => ingredient.name) || [],
        dislikedIngredients:
          data.hateIngredients?.map((ingredient) => ingredient.name) || [],
        tryNewFoodFrequency: data.tryNewFoodFrequency.toString(),
        eatHealthyFoodLikelihood: data.eatHealthyFoodLikelihood.toString(),
        dineOutFrequency: data.dineOutFrequency.toString(),
        takeoutFrequency: data.takeoutFrequency.toString(),
        dietaryPreferences: (data.dietaryPreferences || []).reduce(
          (acc, key) => ({ ...acc, [key]: true }),
          {
            Vegetarian: false,
            Vegan: false,
            Halal: false,
            Kosher: false,
            'Gluten-Free': false,
            'Dairy-Free': false,
            'Nut-Free': false,
          }
        ),
        foodAllergies: (data.allergies || []).reduce(
          (acc, key) => ({ ...acc, [key]: true }),
          {
            Peanuts: false,
            'Tree Nuts': false,
            Milk: false,
            Eggs: false,
            Wheat: false,
            Soy: false,
            Fish: false,
            Shellfish: false,
          }
        ),
      });
      toastNotification('Personal preference updated successfully', 'success');
    } catch (error) {
      console.error('Error updating personal preference:', error);
      toastNotification('Error updating personal preference', 'error');
    }
  };

  const tabs = ['Cuisines', 'Dishes', 'Personal'] as const;
  type TabType = (typeof tabs)[number];

  const [openSelectType, setOpenSelectType] = useState<
    'dietary' | 'allergy' | null
  >(null);

  const tabRoutes: Record<TabType, string> = {
    Cuisines: '/settings/questionnaire/cuisines',
    Dishes: '/settings/questionnaire/dishes',
    Personal: '/settings/questionnaire/personal',
  };

  const reactSelectStyles = (hasError: boolean) => ({
    control: (base: CSSObjectWithLabel) => ({
      ...base,
      borderColor: hasError ? 'red' : '#E5E7EB',
      '&:hover': {
        borderColor: '#8A3FFC',
      },
    }),
    multiValue: (base: CSSObjectWithLabel) => ({
      ...base,
      backgroundColor: 'rgba(138, 63, 252, 0.1)',
    }),
    multiValueLabel: (base: CSSObjectWithLabel) => ({
      ...base,
      color: '#8A3FFC',
    }),
    multiValueRemove: (base: CSSObjectWithLabel) => ({
      ...base,
      color: '#8A3FFC',
      ':hover': {
        backgroundColor: 'rgba(138, 63, 252, 0.2)',
        color: '#9B51E0',
      },
    }),
  });

  return (
    <SettingsPageLayout activeTab="taste-preferences">
      <div className="flex justify-center mb-8">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => navigate(tabRoutes[tab])}
            className={`pb-4 px-4 text-sm font-medium ${
              activeTab === tab
                ? 'text-purple-600 border-b-2 border-purple-600'
                : 'text-gray-500'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div>
          <label className="block text-sm font-medium mb-2">
            What is your favourite cuisine
          </label>
          <Controller
            name="favouriteCuisines"
            control={control}
            render={({ field }) => (
              <AsyncSelect
                {...field}
                isMulti
                isClearable
                isSearchable
                loadOptions={filterCuisines}
                getOptionLabel={(option: FoodTag) => option.name}
                getOptionValue={(option: FoodTag) => option.name}
                placeholder="Type to search cuisines..."
                className="react-select-container"
                classNamePrefix="react-select"
                styles={reactSelectStyles(!!errors.favouriteCuisines)}
              />
            )}
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">
            What is your favourite dish
          </label>
          <Controller
            name="favouriteDishes"
            control={control}
            render={({ field }) => (
              <AsyncSelect
                {...field}
                isMulti
                isClearable
                isSearchable
                loadOptions={filterDishes}
                getOptionLabel={(option: FoodTag) => option.name}
                getOptionValue={(option: FoodTag) => option.name}
                placeholder="Type to search dishes..."
                className="react-select-container"
                classNamePrefix="react-select"
                styles={reactSelectStyles(!!errors.favouriteDishes)}
              />
            )}
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">
            What ingredients do you love?
          </label>
          <Controller
            name="loveIngredients"
            control={control}
            render={({ field }) => (
              <AsyncSelect
                {...field}
                isMulti
                isClearable
                isSearchable
                loadOptions={filterIngredients}
                getOptionLabel={(option: FoodTag) => option.name}
                getOptionValue={(option: FoodTag) => option.name}
                placeholder="Type to search ingredients..."
                className="react-select-container"
                classNamePrefix="react-select"
                styles={reactSelectStyles(!!errors.loveIngredients)}
              />
            )}
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">
            What ingredients don't you like?
          </label>
          <Controller
            name="hateIngredients"
            control={control}
            render={({ field }) => (
              <AsyncSelect
                {...field}
                isMulti
                isClearable
                isSearchable
                loadOptions={filterIngredients}
                getOptionLabel={(option: FoodTag) => option.name}
                getOptionValue={(option: FoodTag) => option.name}
                placeholder="Type to search ingredients..."
                className="react-select-container"
                classNamePrefix="react-select"
                styles={reactSelectStyles(!!errors.hateIngredients)}
              />
            )}
          />
        </div>

        <div className="p-4">
          {personalItems.map((item) => (
            <Controller
              key={item.key}
              name={item.key}
              control={control}
              render={({ field }) => (
                <SliderQuestion
                  label={item.label}
                  description={item.description}
                  value={field.value}
                  onChange={field.onChange}
                />
              )}
            />
          ))}
        </div>

        <div>
          <div
            className="flex items-center justify-between cursor-pointer"
            onClick={() => setOpenSelectType('dietary')}
          >
            <label className="block text-sm font-medium">
              What are your dietary preferences?
            </label>
            <div className="flex items-center text-sm text-gray-400">
              <span className="truncate max-w-xs">
                {dietaryPreferencesValue && dietaryPreferencesValue.length > 0
                  ? dietaryPreferencesValue.join(', ')
                  : 'None'}
              </span>
              <ChevronRight className="w-4 h-4 ml-1" />
            </div>
          </div>

          {openSelectType === 'dietary' && (
            <div className="mt-2 p-4 border rounded-lg shadow bg-white space-y-2">
              {[
                'Vegetarian',
                'Vegan',
                'Halal',
                'Kosher',
                'Gluten-Free',
                'Dairy-Free',
                'Nut-Free',
              ].map((option) => (
                <div key={option} className="flex items-center">
                  <Controller
                    name="dietaryPreferences"
                    control={control}
                    render={({ field }) => (
                      <label
                        htmlFor={option}
                        className="flex items-center text-sm cursor-pointer"
                      >
                        <input
                          id={option}
                          type="checkbox"
                          className="mr-2"
                          checked={field.value?.includes(option)}
                          onChange={(e) => {
                            const newValues = e.target.checked
                              ? [...(field.value || []), option]
                              : (field.value || []).filter((v) => v !== option);
                            field.onChange(newValues);
                          }}
                        />
                        {option}
                      </label>
                    )}
                  />
                </div>
              ))}
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setOpenSelectType(null)}
                  className="mt-2 px-4 py-1 bg-purple-600 text-white rounded-full text-sm"
                >
                  Done
                </button>
              </div>
            </div>
          )}
        </div>

        <div>
          <div
            className="flex items-center justify-between cursor-pointer"
            onClick={() => setOpenSelectType('allergy')}
          >
            <label className="block text-sm font-medium">
              Do you have any food allergies?
            </label>
            <div className="flex items-center text-sm text-gray-400">
              <span className="truncate max-w-xs">
                {allergiesValue && allergiesValue.length > 0
                  ? allergiesValue.join(', ')
                  : 'None'}
              </span>
              <ChevronRight className="w-4 h-4 ml-1" />
            </div>
          </div>

          {openSelectType === 'allergy' && (
            <div className="mt-2 p-4 border rounded-lg shadow bg-white space-y-2">
              {[
                'Peanuts',
                'Shellfish',
                'Lactose',
                'Eggs',
                'Wheat',
                'Soy',
                'Fish',
              ].map((option) => (
                <div key={option} className="flex items-center">
                  <Controller
                    name="allergies"
                    control={control}
                    render={({ field }) => (
                      <label
                        htmlFor={option}
                        className="flex items-center text-sm cursor-pointer"
                      >
                        <input
                          id={option}
                          type="checkbox"
                          className="mr-2"
                          checked={field.value?.includes(option)}
                          onChange={(e) => {
                            const newValues = e.target.checked
                              ? [...(field.value || []), option]
                              : (field.value || []).filter((v) => v !== option);
                            field.onChange(newValues);
                          }}
                        />
                        {option}
                      </label>
                    )}
                  />
                </div>
              ))}
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setOpenSelectType(null)}
                  className="mt-2 px-4 py-1 bg-purple-600 text-white rounded-full text-sm"
                >
                  Done
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="flex justify-between pt-6">
          <button
            type="button"
            onClick={() => navigate('/settings/questionnaire/dishes')}
            className="text-purple-600 font-medium"
          >
            Go Back
          </button>
          <button
            type="submit"
            className={`bg-purple-600 text-white rounded-full py-2 px-8 ${
              isPending ? 'opacity-50 cursor-not-allowed' : ''
            }`}
            disabled={isPending}
          >
            {isPending ? 'Updating...' : 'Finish'}
          </button>
        </div>
      </form>
    </SettingsPageLayout>
  );
};

export default QuestionnairePersonal;
