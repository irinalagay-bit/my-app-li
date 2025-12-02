import { Button, DatePicker, Form, InputNumber, Modal, Select, Spin } from "antd";
import React from "react"
import { AppDispatch } from "../store.ts";
import { useDispatch } from "react-redux";
import { addExpense, getExpenseData } from "../service/appServiceBackend.ts";
import TextArea from "antd/es/input/TextArea";
import { BUTTON_TEXT, EXPENSE_TYPE } from "../constants/dictionaries.ts";
import { AddExpense, ExpenseField, FieldFormat, FieldPlaceholder, FieldRules, FieldStyle, ModalTitle } from "../constants/appConstant.ts";
import { Toast } from "antd-mobile";
import dayjs from "dayjs";

interface AddExpenseModalProps {
  setIsAddExpense: (isOpen: boolean) => void;
  isAddExpense: boolean;
}

export const AddExpenseModal: React.FC<AddExpenseModalProps> = ({setIsAddExpense, isAddExpense}) => {
    const dispatch: AppDispatch = useDispatch();
    const [form] = Form.useForm();
    const [loading, setLoading] = React.useState<boolean>(false);

    const handleSubmit = (values: AddExpense) => {
      setLoading(true);
      addExpense(values)
        .then((expenseId) => {
          const fetchData = async () => {
            setLoading(true);
            try {
              await getExpenseData(dispatch);
            } catch (error) {
              console.error("Ошибка загрузки данных:", error);
            } finally {
              setLoading(false);
            }
          };
          fetchData();
          setLoading(false);
          setIsAddExpense(false);
          form.resetFields();
          expenseId
            ? Toast.show({content: <div><b>Готово!</b><div>Расход № {expenseId}</div></div>, icon: 'success', duration: 3000 })
            : Toast.show({content: `Ошибка!`, icon: 'fail', duration: 3000 });
        });
    };

    return (
      <>
        <Modal
          title={ModalTitle.AddExpense}
          open={isAddExpense}
          onCancel={() => {
            setIsAddExpense(false);
            form.resetFields();
          }}
          style={{ maxWidth: '80%' }}
          footer={null}
        >
          <Spin spinning={loading}>
            <Form
              form={form}
              layout="vertical"
              onFinish={handleSubmit}
              initialValues={{
                expenseDate: dayjs(dayjs().format(FieldFormat.Date), FieldFormat.Date),
              }}
            >
              <Form.Item
                label={ExpenseField.ExpenseTypeLabel}
                name={ExpenseField.ExpenseType}
                rules={[FieldRules.Required]}
              >
                <Select
                  options={EXPENSE_TYPE}
                  onSelect={(value: string) => {
                    form.setFieldsValue({[ExpenseField.ExpenseType]: value});
                  }}
                />
              </Form.Item>
              <Form.Item
                label={ExpenseField.AmountLabel}
                name={ExpenseField.Amount}
                rules={[FieldRules.Required,FieldRules.ExpenseAmount]}
              >
                <InputNumber style={FieldStyle.InputStyle} />
              </Form.Item>
              <Form.Item
                label={ExpenseField.CommentLabel}
                name={ExpenseField.Comment}
                rules={[FieldRules.Required]}
              >
                <TextArea
                  showCount
                  maxLength={1000}
                  placeholder={FieldPlaceholder.Comment}
                  autoSize={{ minRows: 2, maxRows: 4 }}
                  style={FieldStyle.AreaStyle}
                />
              </Form.Item>
              <Form.Item
                label={ExpenseField.ApartNumLabel}
                name={ExpenseField.ExpenseDate}
                rules={[FieldRules.Required]}
              >
                <DatePicker
                  style={FieldStyle.InputStyle}
                  format={FieldFormat.Date}
                  inputReadOnly={true}
                  placeholder={FieldPlaceholder.Date}
                  defaultValue={dayjs(dayjs().format(FieldFormat.Date), FieldFormat.Date)}
                />
              </Form.Item>
              <Form.Item style={{ textAlign: "center" }}>
                <Button type="primary" htmlType="submit">
                  {BUTTON_TEXT.Add}
                </Button>
                <Button onClick={() => setIsAddExpense(false)} style={{ marginLeft: 8,  marginTop: 10}}>
                  {BUTTON_TEXT.Cancel}
                </Button>
              </Form.Item>
              <Form.Item name={ExpenseField.OptyId} hidden={true}></Form.Item>
              <Form.Item name={ExpenseField.ApartNum} hidden={true}></Form.Item>
            </Form>
          </Spin>
        </Modal>
      </>
    )
}