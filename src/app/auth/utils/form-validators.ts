import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function matchControlsValidator(
  controlName: string,
  matchingControlName: string
): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const parent = control as AbstractControl;
    const first = parent.get(controlName);
    const second = parent.get(matchingControlName);
    if (!first || !second) return null;

    if (second.errors && !second.errors['mismatch']) return null;

    const mismatch = first.value !== second.value;
    second.setErrors(mismatch ? { mismatch: true } : null);
    return null;
  };
}

