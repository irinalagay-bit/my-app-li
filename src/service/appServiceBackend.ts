import { AppDispatch } from '../store.ts';
import dayjs from 'dayjs';
import axios from 'axios';
import { AddExpense, FieldFormat } from '../constants/appConstant.ts';
import { setExpense } from '../slices/expenseSlice.ts';

export const API_URL = 'https://palvenko-production.up.railway.app';

export const endpoints = {
  ADD_ORDER: `${API_URL}/endpoints/tax/add-order`,
  LOGIN: `${API_URL}/endpoints/login`,
  EXPENSE: `${API_URL}/endpoints/expense`,
  EXPENSES: `${API_URL}/endpoints/expenses`,
};

export const addExpense = async (values: AddExpense) => {
  try {
    const payload = {
      optyId: values.optyId,
      expenseType: values.expenseType,
      paymentType: values.paymentType,
      amount: ['Комм. Алатау', 'Снятие', 'Расход', 'Комм. Павленко'].includes(
        values.expenseType
      )
        ? -values.amount
        : values.amount,
      createBy: localStorage.getItem('login')
        ? localStorage.getItem('login')
        : 'newApp',
      expenseDate: dayjs().format(FieldFormat.DateEN),
      comment: values.comment,
      apartNum: values.apartNum,
      invoice: values.expenseType === 'Комм. Алатау' ? 'Выставить Комм' : '',
    };

    const response = await axios.post(endpoints.EXPENSE, payload);

    console.log('Ответ сервера:', response.data);
    return response?.data?.message?.expense_id;
  } catch (error: any) {
    if (axios.isAxiosError(error)) {
      console.error('Ошибка запроса:', error.response?.data);
    } else {
      console.error('Непредвиденная ошибка:', error);
    }
  }
};

export const loginUser = async (login: string, password: string) => {
  try {
    const payload = {
      login: login,
      password: password,
    };

    const response = await axios.post(endpoints.LOGIN, payload);
    if (!response?.data['access_token']) {
      throw new Error(`Ошибка пустой token`);
    }
    localStorage.setItem('access_token', response.data.access_token);
    localStorage.setItem('login', login);
    return response;
  } catch (error: any) {
    if (axios.isAxiosError(error)) {
      console.error('Ошибка запроса:', error.response?.data);
    } else {
      console.error('Непредвиденная ошибка:', error);
    }
  }
};

export const getExpenseData = async (dispatch: AppDispatch) => {
  try {
    const { data } = await axios.get(endpoints.EXPENSES);

    const expense = data.message?.expenses || [];

    dispatch(setExpense(expense));
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error('Ошибка запроса:', error.response?.status);
    } else {
      console.error('Непредвиденная ошибка:', error);
    }
  }
};

export interface AddOrder {
  firstName: string;
  lastName: string;
  phone: string;
  product: string;
  amount: number;
  orderDt: string;
}

export const addOrder = async (values: AddOrder) => {
  try {
    const payload = {
      firstName: values.firstName,
      lastName: values.lastName,
      phone: values.phone,
      product: values.product,
      amount: values.amount,
      orderDt: values.orderDt,
    };

    const response = await axios.post(endpoints.ADD_ORDER, payload);

    console.log('Ответ сервера:', response.data);
    return response?.data?.message?.con_id;
  } catch (error: any) {
    if (axios.isAxiosError(error)) {
      console.error('Ошибка запроса:', error.response?.data);
    } else {
      console.error('Непредвиденная ошибка:', error);
    }
  }
};
