import { Alert } from "react-native";
import { useEffect, useState, useCallback } from "react";

// Define the options for the useAppwrite hook.
interface UseAppwriteOptions<T, P extends Record<string, string | number>> {
  // The asynchronous function to be called (e.g., an Appwrite SDK method).
  fn: (params: P) => Promise<T>;
  // Optional parameters to pass to the function. Defaults to an empty object.
  params?: P;
  // Optional boolean to skip the initial data fetching. Defaults to false.
  skip?: boolean;
}

// Define the return type of the useAppwrite hook.
interface UseAppwriteReturn<T, P> {
  // The fetched data, or null if still loading or an error occurred.
  data: T | null;
  // A boolean indicating whether the data is currently being loaded.
  loading: boolean;
  // An error message, or null if no error occurred.
  error: string | null;
  // A function to manually refetch the data with new parameters.
  refetch: (newParams: P) => Promise<void>;
}

// A generic React hook for interacting with Appwrite (or any Promise-based API).
export const useAppwrite = <T, P extends Record<string, string | number>>({
  fn,
  params = {} as P,
  skip = false,
}: UseAppwriteOptions<T, P>): UseAppwriteReturn<T, P> => {
  // State to store the fetched data.
  const [data, setData] = useState<T | null>(null);
  // State to track the loading status. Initialized based on the 'skip' option.
  const [loading, setLoading] = useState(!skip);
  // State to store any error message.
  const [error, setError] = useState<string | null>(null);

  // useCallback hook to memoize the fetchData function.
  const fetchData = useCallback(
    async (fetchParams: P) => {
      // Set loading to true before starting the data fetching.
      setLoading(true);
      // Clear any previous error.
      setError(null);

      try {
        // Call the provided function with the given parameters.
        const result = await fn(fetchParams);
        // Set the fetched data to the state.
        setData(result);
      } catch (err: unknown) {
        // Handle errors during data fetching.
        const errorMessage =
          err instanceof Error ? err.message : "An unknown error occurred";
        // Set the error message to the state.
        setError(errorMessage);
        // Display an alert with the error message.
        Alert.alert("Error", errorMessage);
      } finally {
        // Set loading to false after the data fetching is complete, regardless of success or failure.
        setLoading(false);
      }
    },
    [fn]
  );

  // useEffect hook to fetch data when the component mounts or when 'params' change.
  useEffect(() => {
    // Only fetch data if 'skip' is false.
    if (!skip) {
      fetchData(params);
    }
  }, []);

  // A function to manually refetch the data with new parameters.
  const refetch = async (newParams: P) => await fetchData(newParams);

  // Return the data, loading status, error message, and refetch function.
  return { data, loading, error, refetch };
};