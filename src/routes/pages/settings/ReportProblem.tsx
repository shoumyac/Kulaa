import { useEffect, useState } from 'react';
import SettingsPageLayout from '@/components/settings/SettingsPageLayout';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useGetProfile } from '@/data/use-user';
import { useSubmitProblemLog } from '@/data/use-settings';

const formSchema = z.object({
  email: z.string().email('Invalid email address'),
  phone: z
    .string()
    .min(10, 'Phone number must be at least 10 digits')
    .max(15, 'Phone number is too long'),
  problem: z
    .string()
    .min(10, 'Please provide more details about the problem')
    .max(1000, 'Problem description is too long'),
});

type FormValues = z.infer<typeof formSchema>;

const ReportProblem = () => {
  const { data: profileData } = useGetProfile();
  const { mutateAsync: submitProblemLog, isPending } = useSubmitProblemLog();

  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error' | null;
    message: string;
  }>({ type: null, message: '' });
  const [screenshots, setScreenshots] = useState<File[]>([]);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: '',
      phone: '',
      problem: '',
    },
  });

  const [previewUrls, setPreviewUrls] = useState<string[]>([]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const filesArray = Array.from(e.target.files);
      setScreenshots((prev) => [...prev, ...filesArray]);

      // Create preview URLs for the new files
      filesArray.forEach((file) => {
        const url = URL.createObjectURL(file);
        setPreviewUrls((prev) => [...prev, url]);
      });
    }
  };

  const onSubmit = async (data: FormValues) => {
    try {
      await submitProblemLog({
        description: data.problem,
        phoneNumber: data.phone,
        screenshots,
        email: data.email,
      });
      setPreviewUrls([]);
      setScreenshots([]);
      setValue('problem', '');
      setSubmitStatus({
        type: 'success',
        message: 'Problem submitted successfully',
      });
    } catch (error) {
      console.error('Error submitting problem log:', error);
      setSubmitStatus({
        type: 'error',
        message: 'Failed to submit problem log',
      });
    }
  };

  const removeScreenshot = (index: number) => {
    setScreenshots((prev) => prev.filter((_, i) => i !== index));
    setPreviewUrls((prev) => {
      URL.revokeObjectURL(prev[index]);
      return prev.filter((_, i) => i !== index);
    });
  };

  useEffect(() => {
    if (profileData) {
      setValue('email', profileData.email);
      setValue('phone', profileData.phoneNumber);
    }
  }, [profileData, setValue]);

  useEffect(() => {
    return () => {
      previewUrls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [previewUrls]);

  return (
    <SettingsPageLayout activeTab="report-problem">
      <div className="w-full">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
          Report a Problem
        </h1>

        <div className="mb-10">
          <p className="text-gray-600 text-center max-w-2xl mx-auto">
            Please feel free to contact us with any issues you're experiencing
            on the Kulaa website. We're here to assist with troubleshooting,
            answer any questions, and ensure a smooth experience. Don't hesitate
            to reach out for support on any technical concerns, feedback, or
            suggestions.
          </p>
        </div>

        {submitStatus.type && (
          <div
            className={`mb-6 p-4 rounded ${
              submitStatus.type === 'success'
                ? 'bg-green-100 text-green-700'
                : 'bg-red-100 text-red-700'
            }`}
          >
            {submitStatus.message}
          </div>
        )}

        <form
          className="space-y-6"
          onSubmit={handleSubmit((data) => {
            onSubmit(data);
          })}
        >
          <div className="flex flex-col md:flex-row md:items-center">
            <label
              htmlFor="email"
              className="w-full md:w-1/4 text-gray-700 font-medium mb-2 md:mb-0"
            >
              Email
            </label>
            <div className="w-full md:w-3/4">
              <input
                type="email"
                id="email"
                placeholder="Email"
                {...register('email')}
                className={`w-full px-4 py-2 border ${
                  errors.email ? 'border-red-500' : 'border-gray-200'
                } rounded focus:outline-none focus:ring-2 focus:ring-purple-600`}
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.email.message}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-col md:flex-row md:items-center">
            <label
              htmlFor="phone"
              className="w-full md:w-1/4 text-gray-700 font-medium mb-2 md:mb-0"
            >
              Phone number
            </label>
            <div className="w-full md:w-3/4">
              <input
                type="tel"
                id="phone"
                placeholder="+91 971"
                {...register('phone')}
                className={`w-full px-4 py-2 border ${
                  errors.phone ? 'border-red-500' : 'border-gray-200'
                } rounded focus:outline-none focus:ring-2 focus:ring-purple-600`}
              />
              {errors.phone && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.phone.message}
                </p>
              )}
            </div>
          </div>

          <div className="border-t border-gray-200 my-8"></div>

          <div className="flex flex-col md:flex-row md:items-start">
            <label
              htmlFor="problem"
              className="w-full md:w-1/4 text-gray-700 font-medium mb-2 md:mb-0 md:pt-2"
            >
              What happened?
            </label>
            <div className="w-full md:w-3/4">
              <textarea
                id="problem"
                rows={6}
                placeholder="Please describe the problem and include any error messages"
                {...register('problem')}
                className={`w-full px-4 py-2 border ${
                  errors.problem ? 'border-red-500' : 'border-gray-200'
                } rounded focus:outline-none focus:ring-2 focus:ring-purple-600`}
              ></textarea>
              {errors.problem && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.problem.message}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-col md:flex-row md:items-center">
            <label className="w-full md:w-1/4 text-gray-700 font-medium mb-2 md:mb-0">
              Attach screenshot(s)
            </label>
            <div className="w-full md:w-3/4">
              <input
                type="file"
                onChange={handleFileChange}
                multiple
                accept="image/*"
                className="hidden"
                id="screenshot-upload"
              />
              <label
                htmlFor="screenshot-upload"
                className="inline-block px-4 py-2 text-purple-600 hover:text-purple-700 cursor-pointer border border-purple-600 rounded hover:bg-purple-50 transition-colors"
              >
                Choose Files
              </label>
              {screenshots.length > 0 && (
                <div className="mt-4 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-1">
                  {previewUrls.map((url, index) => (
                    <div key={url} className="relative group">
                      <img
                        src={url}
                        alt={`Screenshot ${index + 1}`}
                        className="object-cover rounded-lg border border-gray-200"
                      />
                      <button
                        type="button"
                        onClick={() => removeScreenshot(index)}
                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="flex justify-center mt-12">
            <button
              type="submit"
              disabled={isPending}
              className={`bg-purple-600 hover:bg-purple-700 text-white font-medium py-3 px-12 rounded-full focus:outline-none focus:ring-2 focus:ring-purple-600 focus:ring-offset-2 transition-colors ${
                isPending ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              {isPending ? 'Submitting...' : 'Submit'}
            </button>
          </div>
        </form>
      </div>
    </SettingsPageLayout>
  );
};

export default ReportProblem;
