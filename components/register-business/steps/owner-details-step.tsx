"use client";

import { useFormContext } from "react-hook-form";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { RegisterBusinessFormFields } from "@/lib/schemas/register-business";

export function OwnerDetailsStep() {
  const {
    register,
    formState: { errors },
  } = useFormContext<RegisterBusinessFormFields>();

  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <h2 className="text-lg font-semibold tracking-tight">Owner details</h2>
        <p className="text-sm text-muted-foreground">
          Identity of the primary business owner for compliance screening.
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="owner_name">Owner name</Label>
          <Input
            id="owner_name"
            autoComplete="name"
            {...register("owner_name")}
            aria-invalid={!!errors.owner_name}
          />
          {errors.owner_name && (
            <p className="text-sm text-destructive">
              {errors.owner_name.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="owner_nin">Owner NIN</Label>
          <Input
            id="owner_nin"
            {...register("owner_nin")}
            aria-invalid={!!errors.owner_nin}
          />
          {errors.owner_nin && (
            <p className="text-sm text-destructive">
              {errors.owner_nin.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="owner_bvn">Owner BVN</Label>
          <Input
            id="owner_bvn"
            {...register("owner_bvn")}
            aria-invalid={!!errors.owner_bvn}
          />
          {errors.owner_bvn && (
            <p className="text-sm text-destructive">
              {errors.owner_bvn.message}
            </p>
          )}
        </div>

        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="date_of_birth">Date of birth</Label>
          <Input
            id="date_of_birth"
            type="date"
            {...register("date_of_birth")}
            aria-invalid={!!errors.date_of_birth}
          />
          {errors.date_of_birth && (
            <p className="text-sm text-destructive">
              {errors.date_of_birth.message}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
