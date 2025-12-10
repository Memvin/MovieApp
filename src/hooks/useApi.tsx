import { SearchType, DetailsResult } from '../models';

const url = 'https://www.omdbapi.com/';
const apiKey = '7fe2beec';

const useApi = () => {
  const searchData = async (title: string, type: SearchType): Promise<any> => {
    const result = await fetch(
      `${url}?s=${encodeURI(title)}&type=${type}&apikey=${apiKey}`
    );
    return result.json();
  };

  const getDetails = async (id: string): Promise<DetailsResult> => {
    const result = await fetch(
      `${url}?i=${id}&plot=full&apikey=${apiKey}`
    );
    return result.json();
  };

  return {
    searchData,
    getDetails
  };
};

export default useApi;
