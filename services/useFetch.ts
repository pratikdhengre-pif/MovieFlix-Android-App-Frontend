// // //fetchMovies
// // //fetchMovieDetails

// // import { useEffect, useState } from "react"

// // //useFetch(fetchMovies)

// // const useFetch = <T> (fetchFunction : () => Promise<T>, autoFetch = true ) => {
// //     const [data, setData] = useState<T | null>(null);
// //     const [loading, setLoading] = useState(false);
// //     const [error, setError] = useState<Error | null> (null);


// //     const fetchData = async () => {
// //         try {

// //             setLoading(true);
// //             setError(null);

// //             const result = await fetchFunction();
            
// //             setData(result);



// //         } catch (err) {
// //             setError(err instanceof Error ? err : new Error('An error occurred'));
// //         } finally {
// //             setLoading(false);
// //         }
// //     }

// //     const reset = () => {
// //         setData(null);
// //         setLoading(false);
// //         setError(null);
// //     }

// //     useEffect(() => {
// //         if(autoFetch) {
// //             fetchData();
// //         }
// //     }, []);

// //     return {data, loading, error, refetch: fetchData, reset};

// // }

// // export default useFetch;

// import { useCallback, useEffect, useState } from "react";

// const useFetch = <T>(
//   fetchFunction: () => Promise<T>,
//   autoFetch = true
// ) => {
//   const [data, setData] = useState<T | null>(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState<Error | null>(null);

//   // Keep fetchData stable between renders
//   const fetchData = useCallback(async () => {
//     try {
//       setLoading(true);
//       setError(null);

//       const result = await fetchFunction();
//       setData(result);
//     } catch (err) {
//       setError(
//         err instanceof Error
//           ? err
//           : new Error("An error occurred")
//       );
//     } finally {
//       setLoading(false);
//     }
//   }, [fetchFunction]);

//   const reset = useCallback(() => {
//     setData(null);
//     setLoading(false);
//     setError(null);
//   }, []);

//   useEffect(() => {
//     if (autoFetch) {
//       fetchData();
//     }
//   }, [autoFetch, fetchData]);

//   return {
//     data,
//     loading,
//     error,
//     refetch: fetchData,
//     reset,
//   };
// };

// export default useFetch;


import { useCallback, useEffect, useRef, useState } from "react";

const useFetch = <T,>(
  fetchFunction: () => Promise<T>,
  autoFetch = true
) => {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const fetchFunctionRef = useRef(fetchFunction);

  // Always keep the latest fetch function
  useEffect(() => {
    fetchFunctionRef.current = fetchFunction;
  }, [fetchFunction]);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const result = await fetchFunctionRef.current();
      setData(result);
    } catch (err) {
      setError(
        err instanceof Error
          ? err
          : new Error("An error occurred")
      );
    } finally {
      setLoading(false);
    }
  }, []);

  const reset = useCallback(() => {
    setData(null);
    setLoading(false);
    setError(null);
  }, []);

  useEffect(() => {
    if (autoFetch) {
      fetchData();
    }
  }, [autoFetch, fetchData]);

  return {
    data,
    loading,
    error,
    refetch: fetchData,
    reset,
  };
};

export default useFetch;

