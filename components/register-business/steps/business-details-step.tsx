"use client";

import { useFormContext } from "react-hook-form";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  BUSINESS_TYPE_OPTIONS,
  type RegisterBusinessFormFields,
} from "@/lib/schemas/register-business";

export function BusinessDetailsStep() {
  const {
    register,
    formState: { errors },
    setValue,
    watch,
  } = useFormContext<RegisterBusinessFormFields>();

  const businessType = watch("business_type");

  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <h2 className="text-lg font-semibold tracking-tight">
          Business details
        </h2>
        <p className="text-sm text-muted-foreground">
          Legal identity of the business and how it is registered.
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="business_name">Business name</Label>
          <Input
            id="business_name"
            {...register("business_name")}
            aria-invalid={!!errors.business_name}
          />
          {errors.business_name && (
            <p className="text-sm text-destructive">
              {errors.business_name.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="cac_number">CAC number</Label>
          <Input
            id="cac_number"
            {...register("cac_number")}
            aria-invalid={!!errors.cac_number}
          />
          {errors.cac_number && (
            <p className="text-sm text-destructive">
              {errors.cac_number.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="cac_document">CAC document (optional)</Label>
          <Input
            id="cac_document"
            type="file"
            className="py-1.5"
            onChange={(e) => {
              const file = e.target.files?.[0];
              setValue("cac_document", file ?? undefined, {
                shouldValidate: true,
              });
            }}
            aria-invalid={!!errors.cac_document}
          />
          {errors.cac_document && (
            <p className="text-sm text-destructive">
              {String(errors.cac_document.message)}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="business_type">Business type</Label>
          <select
            id="business_type"
            className="h-8 w-full rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm shadow-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-input/30"
            value={businessType}
            onChange={(e) =>
              setValue(
                "business_type",
                e.target.value as RegisterBusinessFormFields["business_type"],
                { shouldValidate: true }
              )
            }
            aria-invalid={!!errors.business_type}
          >
            {BUSINESS_TYPE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          {errors.business_type && (
            <p className="text-sm text-destructive">
              {errors.business_type.message}
            </p>
          )}
        </div>

        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="industry">Industry</Label>
          <Input
            id="industry"
            {...register("industry")}
            aria-invalid={!!errors.industry}
          />
          {errors.industry && (
            <p className="text-sm text-destructive">
              {errors.industry.message}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
