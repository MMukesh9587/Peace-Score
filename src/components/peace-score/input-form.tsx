'use client';

import { useEffect, type ComponentProps } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import {
  Smartphone,
  Users,
  BellRing,
  MousePointerClick,
  BedDouble,
  BrainCircuit,
  Loader2,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import type { PeaceScoreInput } from '@/lib/types';

export const formSchema = z.object({
  screenTimeMinutes: z.number().min(0).max(1440),
  socialMinutes: z.number().min(0).max(1440),
  notificationsCount: z.number().min(0).max(1000),
  pickups: z.number().min(0).max(1000),
  sleepHours: z.number().min(0).max(24),
  focusBlocks: z.number().min(0).max(1440),
}).refine(data => data.socialMinutes <= data.screenTimeMinutes, {
  message: 'Social time cannot exceed total screen time.',
  path: ['socialMinutes'],
});

type InputFormProps = {
  onSubmit: (data: PeaceScoreInput) => void;
  isLoading: boolean;
};

export default function InputForm({ onSubmit, isLoading }: InputFormProps) {
  const form = useForm<PeaceScoreInput>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      screenTimeMinutes: 300,
      socialMinutes: 120,
      notificationsCount: 80,
      pickups: 60,
      sleepHours: 7,
      focusBlocks: 30,
    },
  });

  const screenTimeValue = form.watch('screenTimeMinutes');

  useEffect(() => {
    const currentSocialTime = form.getValues('socialMinutes');
    if (currentSocialTime > screenTimeValue) {
      form.setValue('socialMinutes', screenTimeValue);
    }
  }, [screenTimeValue, form]);

  const formatMinutes = (minutes: number) => {
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return `${h}h ${m}m`;
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle as="h1" className="font-headline text-3xl">Check Your Peace Score</CardTitle>
        <CardDescription>
          Answer a few questions about your digital habits to get your score and personalized tips.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              <SliderField
                control={form.control}
                name="screenTimeMinutes"
                label="Total Screen Time"
                icon={Smartphone}
                max={960}
                step={15}
                formatValue={formatMinutes}
              />
              <SliderField
                control={form.control}
                name="socialMinutes"
                label="Social Media Time"
                icon={Users}
                max={screenTimeValue}
                step={10}
                formatValue={formatMinutes}
              />
              <SliderField
                control={form.control}
                name="notificationsCount"
                label="Daily Notifications"
                icon={BellRing}
                max={300}
                step={5}
              />
              <SliderField
                control={form.control}
                name="pickups"
                label="Daily Phone Pickups"
                icon={MousePointerClick}
                max={200}
                step={5}
              />
              <SliderField
                control={form.control}
                name="sleepHours"
                label="Hours of Sleep"
                icon={BedDouble}
                max={12}
                step={0.5}
                formatValue={val => `${val} hours`}
              />
              <SliderField
                control={form.control}
                name="focusBlocks"
                label="Uninterrupted Focus"
                icon={BrainCircuit}
                max={240}
                step={10}
                formatValue={formatMinutes}
              />
            </div>

            <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Calculating...
                </>
              ) : (
                'Calculate Peace Score'
              )}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}

interface SliderFieldProps {
  control: any;
  name: keyof PeaceScoreInput;
  label: string;
  icon: React.ElementType;
  max: number;
  step: number;
  formatValue?: (value: number) => string;
}

function SliderField({
  control,
  name,
  label,
  icon: Icon,
  max,
  step,
  formatValue = val => val.toString(),
}: SliderFieldProps) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem className="space-y-4">
          <div className="flex items-center justify-between">
            <FormLabel className="flex items-center gap-2 text-base">
              <Icon className="h-5 w-5 text-accent" />
              {label}
            </FormLabel>
            <span className="text-sm font-semibold text-primary w-24 text-right">
              {formatValue(field.value)}
            </span>
          </div>
          <FormControl>
            <Slider
              value={[field.value]}
              onValueChange={vals => field.onChange(vals[0])}
              max={max}
              step={step}
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
