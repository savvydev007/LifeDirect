import { useEffect } from "react";
import { useForm, UseFormReturn } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ZodSchema } from "zod";

interface UseFormHandlerProps<T> {
  defaultValues?: T;
  schema: ZodSchema;
  open: boolean;
}

import { FieldValues } from "react-hook-form";

export function useFormHandler<T extends FieldValues>({
  defaultValues,
  schema,
  open,
}: UseFormHandlerProps<T>): UseFormReturn<T> {
  const formMethods = useForm<T>({
    resolver: zodResolver(schema),
  });

  const { reset } = formMethods;

  useEffect(() => {
    reset(open ? defaultValues : ({} as T));
  }, [open, defaultValues, reset]);

  return formMethods;
}
