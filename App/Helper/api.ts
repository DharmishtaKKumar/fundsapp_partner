// import React from 'react';
import { Service } from '../Service';
import { Store } from '../Store';

// Types
interface ApiResponse<T = any> {
  status_code: number;
  data?: T;
  message?: string;
  [key: string]: any;
}

// API Function - get profile data
export async function _getProfile(_token: string): Promise<ApiResponse> {
  try {
    const get = true;
    const api = 'profile/get';
    const token = _token;
    const params = null;

    const response: ApiResponse = await Service(get, api, params, token);
    console.log(api, 'response ::=> +', token);

    if (response.status_code === 200) {
      Store.dispatch({ type: 'USER', data: response.data });
    }

    return response;
  } catch (err) {
    console.log('Something went wrong while fetching data.', err);
    return { status_code: 500, message: 'error' };
  }
}
