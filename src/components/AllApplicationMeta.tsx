import { Table, Tag } from "antd";
import { ExpenseField, ExpenseFieldData } from "../constants/appConstant.ts"

export const expenseMeta = [{
  title: ExpenseField.ExpenseLabel,
  dataIndex: ExpenseFieldData.Type,
  key: ExpenseFieldData.Type,
  render: (status: String, record: any) => {
    const date = new Date(record?.[ExpenseFieldData.ExpenseDate]);
    return <>
      <Tag color={"#2db7f5"}>{record?.[ExpenseFieldData.Type]}</Tag>
      <Tag color="blue">
        {`${date.getDate().toString().padStart(2, "0")}.${(date.getMonth() + 1)
          .toString()
          .padStart(2, "0")}.${date.getFullYear().toString().slice(-2)}`}
      </Tag>
    </>
  },
  width: 260,
}, {
    title: ExpenseField.AmountLabel,
    dataIndex: ExpenseFieldData.Amount,
    key: ExpenseField.Amount,
    width: 90,
      render: (status: string, record: any) => {
      const rawSum = Number(record?.[ExpenseFieldData.Amount]) || 0
      const expenseSum = rawSum.toLocaleString("ru-RU")

      return (
        <Tag color={rawSum > 0 ? "green" : "red"}>
          {expenseSum}
        </Tag>
      )
    },
  }, Table.EXPAND_COLUMN];
