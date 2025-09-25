import { ref } from 'vue';
import axios, { AxiosError } from 'axios';
import type { AxiosRequestConfig, AxiosResponse } from 'axios';

export function useApi<T>() {
  const data = ref<T | null>(null);
  const error = ref<AxiosError | null>(null);
  const loading = ref<boolean>(false);
  const success = ref<boolean>(false);
  const status = ref<number | null>(null);

  const request = async (config: AxiosRequestConfig) => {
    loading.value = true;
    error.value = null;
    success.value = false;
    status.value = null;

    try {
      const response: AxiosResponse<T> = await axios(config);
      data.value = response.data;
      status.value = response.status;
      success.value = true;
    } catch (err) {
      error.value = err as AxiosError;
      status.value = error.value?.response?.status || null;
    } finally {
      loading.value = false;
    }
  };

  return {
    data,
    error,
    loading,
    success,
    status,
    request,
  };
}
