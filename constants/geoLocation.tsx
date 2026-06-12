import Geocoder from 'react-native-geocoding';
import requestServer from '../workers/requestServer';
import { BASE_URL, METHODS } from '../constants/API_constants';

import store from '../store/';

export const getAddressByCoordinates = async (...args) => {
  const Map_Key = "AIzaSyCThJkHNxhDKsy3bMkostIgMfeCDbupyNQ";

  Geocoder.init(Map_Key);
  const geocoderResponse = await new Promise((resolve, reject) => {
    Geocoder.from(...args)
      .then(json => {
        resolve(!!json.results ? json.results[0] : []);
      })
      .catch(error => {
        reject(error);
        console.warn('Error:', error);
      });
  });

  return geocoderResponse;
};

export const googlePlacesApiRemote = async (searchText: string) => {
  const Map_Key = 'AIzaSyCThJkHNxhDKsy3bMkostIgMfeCDbupyNQ';
  try {
    const url = `https://maps.googleapis.com/maps/api/place/autocomplete/json?input=${encodeURIComponent(
      searchText,
    )}&types=geocode&key=${Map_Key}&components=country:in`;
    const response = await fetch(url);
    const data = await response.json();
    return data;
  } catch (err) {
    console.log('googlePlacesApiRemote error:', err);
    return false;
  }
};

export const googlePlacesTextSearchRemote = async (
  searchText: string,
) => {
  const Map_Key = 'AIzaSyAkhGq7CwX01fNknWn5ViHAszRqBKTW3_U';
  try {
    const url = `https://maps.googleapis.com/maps/api/place/findplacefromtext/json?input=${encodeURIComponent(
      searchText,
    )}&inputtype=textquery&fields=formatted_address,geometry,name,place_id&key=${Map_Key}`;

    const response = await fetch(url);
    const data = await response.json();

    if (!data || typeof data !== 'object') {
      return {
        candidates: [],
        status: 'ERROR',
      };
    }

    if (data.status === 'OK') {
      return {
        candidates: data.candidates || [],
        status: 'OK',
      };
    }

    console.warn(
      'googlePlacesTextSearchRemote status:',
      data.status,
      data.error_message,
    );
    return {
      candidates: [],
      status: data.status,
      error_message: data.error_message,
    };
  } catch (err) {
    console.log('googlePlacesTextSearchRemote error:', err);
    return {
      candidates: [],
      status: 'ERROR',
      error_message: err?.message || err,
    };
  }
};

export const searchAddressRemote = async (searchText: string) => {
  try {
    const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(
      searchText,
    )}&format=json&addressdetails=1&limit=10`;
    const response = await fetch(url, {
      headers: {
        Accept: 'application/json',
        'User-Agent': 'BakeryApp/1.0 (your@email.com)',
      },
    });
    const data = await response.json();
    console.log('OSM search:', searchText, 'results:', Array.isArray(data) ? data.length : 0);
    return Array.isArray(data) ? data : [];
  } catch (err) {
    console.log('searchAddressRemote error:', err);
    return [];
  }
};
export const googleReverseCodingRemote = async (payload: any) => {
  const Map_Key: any = store.getState().app.mapKey;  
  // console.log("Map_KeyMap_KeyMap_Key",Map_Key)
  
  try {
    const response = await requestServer(METHODS.GET, `https://maps.googleapis.com/maps/api/geocode/json?latlng=${payload.latitude},${payload.longitude}&key=${'AIzaSyCThJkHNxhDKsy3bMkostIgMfeCDbupyNQ'}`,);
    return response ? response : failedLog("googleReverseCoding()", response)
  } catch (err) {
    console.log(err)
    return false;
  }
};
export const reverseGeoCodeRemote = async (payload: any) => {
  try {
    const url = `https://nominatim.openstreetmap.org/reverse?lat=${payload.latitude}&lon=${payload.longitude}&format=json`;

    const response = await fetch(url, {
      headers: {
        'Accept': 'application/json',
        'User-Agent': 'YourAppName/1.0 (your@email.com)', // REQUIRED
      },
    });

    const data = await response.json();
    return data;
  } catch (error) {
    console.log('reverseGeoCodeRemote error:', error);
    return null;
  }
};

const failedLog = (functionname: string, response: any) => {
  throw response;
};
