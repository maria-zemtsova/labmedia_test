import { reactive, toRefs } from 'vue';

interface Field {
  value: any;
  rules: Array<(value: any) => boolean | string>;
}

interface FormState {
  [field: string]: {
    isValid: boolean;
    errorMessage: string | null;
  };
}

export function useFormValidation(fields: Record<string, Field>) {
  const formState = reactive<FormState>({});

  Object.keys(fields).forEach((fieldName) => {
    formState[fieldName] = {
      isValid: true,
      errorMessage: null,
    };
  });

  const validateField = (fieldName: string): void => {
    const field = fields[fieldName];
    if (!field) return;

    let isValid = true;
    let errorMessage: string | null = null;

    for (const rule of field.rules) {
      const result = rule(field.value);
      if (typeof result === 'string') {
        isValid = false;
        errorMessage = result;
        break;
      }
    }

    formState[fieldName] = {
      isValid,
      errorMessage,
    };
  };

  const validateForm = (): boolean => {
    let isFormValid = true;

    Object.keys(fields).forEach((fieldName) => {
      validateField(fieldName);
      if (!formState[fieldName].isValid) {
        isFormValid = false;
      }
    });

    return isFormValid;
  };

  return {
    ...toRefs(formState),
    validateField,
    validateForm,
  };
}
