"use client";

import { useFormContext } from "react-hook-form";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { RegisterBusinessFormFields } from "@/lib/schemas/register-business";

export function ContactDetailsStep() {
  const {
    register,
    formState: { errors },
  } = useFormContext<RegisterBusinessFormFields>();

  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <h2 className="text-lg font-semibold tracking-tight">
          Business Contact
        </h2>
        <p className="text-sm text-muted-foreground">
          How we reach your business about this verification.
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="email">Business Email</Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            {...register("email")}
            aria-invalid={!!errors.email}
          />
          {errors.email && (
            <p className="text-sm text-destructive">{errors.email.message}</p>
          )}
        </div>

        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="phone_number">Business Phone number</Label>
          <Input
            id="phone_number"
            type="tel"
            autoComplete="tel"
            {...register("phone_number")}
            aria-invalid={!!errors.phone_number}
          />
          {errors.phone_number && (
            <p className="text-sm text-destructive">
              {errors.phone_number.message}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
