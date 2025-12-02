export enum ExpenseType {
  Return = 'Возврат',
  Expense = 'Расход',
  Income = 'Пополнение',
  Removal = 'Снятие',
  Other = 'Другое',
}

export const EXPENSE_TYPE = [
  { value: ExpenseType.Expense, label: ExpenseType.Expense },
  { value: ExpenseType.Income, label: ExpenseType.Income },
  { value: ExpenseType.Removal, label: ExpenseType.Removal },
  { value: ExpenseType.Other, label: ExpenseType.Other },
];

export enum STEP_STATUS {
  Process = 'process',
  Finish = 'finish',
  Error = 'error',
}

export enum BUTTON_TEXT {
  Ok = 'OK',
  Cancel = 'Отмена',
  Add = 'Добавить',
}

export enum MODAL_TEXT {
  OptyCloseText = 'Подтвердите закрытие договора!',
  NotFound = 'Не найдено',
  UpdateOptyPaymentDate = 'Подтвердите изменение даты платежа',
}
