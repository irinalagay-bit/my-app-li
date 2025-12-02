export enum ModalTitle {
  AllOpportunity = 'Все договора',
  AddExpense = 'Добавить расход',
  AddOpportunity = 'Добавить договор',
  AddPayment = 'Добавить платеж',
  Expenses = 'Расходы',
  OpportunityDetail = 'Детали договора',
  PaymentsMonthProgress = 'Платежи за текущий месяц',
  Contacts = 'Контакты',
  Payments = 'Платежи',
}

export enum FieldPlaceholder {
  OptyName = 'Введите номер квартиры или ФИО',
  Date = 'Введите дату',
  Comment = 'Введите комментарий',
  ApartNum = 'Введите номер квартиры',
  SearchApartNum = 'Поиск по номеру квартиры...',
  EnterUsername = 'Введите имя пользователя...',
  EnterPassword = 'Введите пароль...',
  EnterContactData = 'Введите данные контакта...',
}

export enum FieldFormat {
  Date = 'DD.MM.YYYY',
  DateEN = 'MM/DD/YYYY',
}

export enum Status {
  Enter = 'Заехал',
}

export enum Stage {
  Signed = 'Заключили',
}

export type NotificationType = 'success' | 'info' | 'warning' | 'error';

export const FieldRules = {
  Required: { required: true, message: 'Заполните поле!' },
  ApartNum: {
    type: 'number',
    min: 11,
    max: 39,
    message: 'Введите число с 11 по 39',
  },
  PhoneNum: {
    pattern: /^\+7\d{10}$/,
    message: 'Формат номера +7 000 000 00 00',
  },
  PhoneFormat: {
    pattern: /^\+7\s\(\d{3}\)\s\d{3}-\d{2}-\d{2}$/,
    message: 'Формат номера +7 (XXX) XXX-XX-XX',
  },
  ClientName: { pattern: /^[A-Za-zА-Яа-яЁё]+$/, message: 'Только буквы!' },
  ExpenseAmount: {
    type: 'number',
    min: 0,
    max: 5000000,
    message: 'Введите сумму от 0 до 5000000',
  },
  PaymentAmount: {
    type: 'number',
    min: 0,
    max: 500000,
    message: 'Введите сумму от 0 до 500 000',
  },
} as const;

export const FieldStyle = {
  InputStyle: {
    height: '36px',
    backgroundColor: '#faf7eeff',
    width: '100%',
  },
  AreaStyle: {
    backgroundColor: '#faf7eeff',
  },
};

// Расходы
export interface AddExpense {
  expenseType: string;
  amount: number;
  comment: string;
  expenseDate: string;
  apartNum: string;
}

export interface OptionType {
  optyId: string;
  value: string;
  label: string;
  apartNum: string;
}

export enum ExpenseField {
  ProductLabel = 'Продукт',
  AmountLabel = 'Сумма',
  OptyNameLabel = 'Договор',
  ExpenseTypeLabel = 'Тип',
  ApartNumLabel = 'Номер квартиры',
  PaymnetTypeLabel = 'Получатель',
  CommentLabel = 'Комментарий',
  ExpenseLabel = 'Тип / № / Дата расхода',

  Product = 'product',
  Amount = 'amount',
  OptyName = 'optyName',
  ExpenseType = 'expenseType',
  ApartNum = 'apartNum',
  PaymentType = 'paymentType',
  Comment = 'comment',
  OptyId = 'optyId',
  ExpenseDate = 'expenseDate',
}

export enum ExpenseFieldData {
  Id = 'expenseId',
  Type = 'type',
  ExpenseDate = 'expenseDate',
  CreatedBy = 'createdBy',
  Amount = 'amount',
  Comment = 'comment',
}

export type ExpenseType = {
  [ExpenseFieldData.Id]: string;
  [ExpenseFieldData.Type]: string;
  [ExpenseFieldData.ExpenseDate]: string;
  [ExpenseFieldData.CreatedBy]: string;
  [ExpenseFieldData.Amount]: string;
  [ExpenseFieldData.Comment]: string;
};

export type FieldType = {
  username?: string;
  password?: string;
};

export interface LoginData {
  username: string;
  password: string;
}

export const PaymentTypes = ['Аренда', 'Депозит', 'Депозит возврат'];

export const ExpensesTypes = ['Расход', 'Комм. Алатау', 'Комм. Павленко'];

export enum ContactFieldData {
  Id = 'ID',
  FirstName = 'First Name',
  LastName = 'Last Name',
  ApartNum = 'Title',
  Type = 'Type',
  Phone = 'Phone',
  Description = 'Description',
  Status = 'Status',
}

export type ContactType = {
  [ContactFieldData.Id]: string;
  [ContactFieldData.FirstName]: string;
  [ContactFieldData.LastName]: string;
  [ContactFieldData.ApartNum]: string;
  [ContactFieldData.Type]: string;
  [ContactFieldData.Phone]: string;
  [ContactFieldData.Description]: string;
  [ContactFieldData.Status]: string;
};

export interface AddContact {
  firstName: string;
  lastName: string;
  phone: string;
  type: string;
  description: string;
}

export enum ContactField {
  ContactLabel = 'Услуга / ФИО / Описание',
  LastNameLabel = 'Фамилия',
  FirstNameLabel = 'Имя',
  PhoneLabel = 'Контактный телефон',
  TypeLabel = 'Услуга',
  DescriptionLabel = 'Описание',

  LastName = 'lastName',
  FirstName = 'firstName',
  Phone = 'phone',
  Type = 'type',
  Description = 'description',
}

export enum PaymentsFieldData {
  Id = 'ID',
  OptyId = 'Opportunity',
  ContactId = 'Contact',
  Amount = 'Amount',
  Created = 'Date/Time',
  PaymentType = 'Notes',
  Product = 'Product',
}

export type PaymentsType = {
  [PaymentsFieldData.Id]: string;
  [PaymentsFieldData.OptyId]: string;
  [PaymentsFieldData.ContactId]: string;
  [PaymentsFieldData.Product]: string;
  [PaymentsFieldData.PaymentType]: string;
  [PaymentsFieldData.Amount]: string;
  [PaymentsFieldData.Created]: string;
};

export enum PaymentsField {
  PaymentsLabel = '№ / Дата / Сумма / ФИО',

  Payment = 'payment',
}

export interface UpdateOptyPayDate {
  optyId: string;
  paymentDate: string;
}

export const OrdersFieldRules = {
  Required: { required: true, message: 'Заполните поле!' },
  PhoneNum: {
    pattern: /^\+7\s?\(\d{3}\)\s?\d{3}-\d{2}-\d{2}$/,
    message: 'Формат номера +7 (000) 000-00-00',
  },
  ClientName: { pattern: /^[A-Za-zА-Яа-яЁё]+$/, message: 'Только буквы!' },
  PaymentAmount: {
    type: 'number',
    min: 0,
    max: 500000,
    message: 'Введите сумму от 0 до 300 000',
  },
} as const;
