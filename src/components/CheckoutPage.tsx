import { useParams, useNavigate } from "react-router-dom";
import { Input, Button, Typography, Card, Form, Divider, message } from "antd";
import { useState } from "react";
import dayjs from "dayjs";
import {
  CreditCardOutlined,
  LeftOutlined,
} from '@ant-design/icons';
import { productItems } from "../constants/ProductItems.tsx";
import { addOrder, AddOrder } from "../service/appServiceBackend.ts";
import { OrdersFieldRules } from "../constants/appConstant.ts";

const { Title, Text } = Typography;
declare global {
  interface Window {
    Telegram?: {
      WebApp?: {
        openLink: (url: string) => void;
        close?: () => void;
        initData?: string;
        initDataUnsafe?: any;
      };
    };
  }
}

export default function CheckoutPage() {
  const [form] = Form.useForm();
  const { productId } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [phone, setPhone] = useState("+7");

  const productItem = productItems.filter((x) => x.id === productId );
  const product = productItem && productItem?.[0]
  const paymentUrl = "https://pay.kaspi.kz/pay/mbps9n3k";


  const showError = (title: string, description?: string) => {
    message.error({
      content: (
        <div>
          <strong>{title}</strong>
          {description && <div style={{ marginTop: 8, fontSize: 12 }}>{description}</div>}
        </div>
      ),
      duration: 5,
    });
  };

const handleSubmit = async (values: AddOrder) => {
    setLoading(true);

    try {
      // 1. Сначала отправляем данные на сервер
      await addOrder(values);

      // Сброс формы после успешной отправки
      form.resetFields();

      // 2. Логика перенаправления
      if (window.Telegram?.WebApp) {
        // СЦЕНАРИЙ 1: Мы внутри Telegram
        // Метод openLink сообщает клиенту Telegram открыть ссылку во внешнем браузере/приложении
        window.Telegram.WebApp.openLink(paymentUrl, { try_instant_view: false });
      } else {
        // СЦЕНАРИЙ 2: Мы в обычном браузере (Safari, Chrome)
        // Используем location.href для прямого перехода.
        // window.open(..., '_blank') здесь часто блокируется Safari из-за задержки await.
        window.location.href = paymentUrl;
      }

    } catch (error: any) {
      console.error('Order submission failed:', error);
      const errMessage = error?.message || 'Ошибка сети. Попробуйте позже.';
      showError('Заказ не отправлен', errMessage);
    } finally {
      setLoading(false);
    }
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, ""); // удалить все недопустимые символы

    if (value.startsWith("7") || value.startsWith("8")) {
      if (value.length > 1) {
        value = "7" + value.substring(1);
      } else {
        value = "7";
      }
    } else if (value.length > 0) {
      value = "7" + value;
    }

    let formattedPhone = "+7";
    if (value.length > 1) {
      formattedPhone += " (" + value.substring(1, 4);
    }
    if (value.length >= 5) {
      formattedPhone += ") " + value.substring(4, 7);
    }
    if (value.length >= 8) {
      formattedPhone += "-" + value.substring(7, 9);
    }
    if (value.length >= 10) {
      formattedPhone += "-" + value.substring(9, 11);
    }

    setPhone(formattedPhone.substring(0, 18));
    form.setFieldsValue({ phone: formattedPhone.substring(0, 18) });
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f5f5f5",
        padding: "16px",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        overflowY: "auto",
      }}
    >
      <Card
        style={{
          borderRadius: "16px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          maxWidth: '500px',
        }}
      >
        <Title level={3}>Подтверждение заказа</Title>
        <Text type="secondary">
          Пожалуйста, проверьте детали и перейдите к оплате.
        </Text>
        <Divider />
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: "20px"}}>
          <Text strong style={{marginRight: '5px', marginTop: '2px'}} type="secondary">Продукт: </Text>
          <Text strong style={{fontSize: '16px'}}>{product.title}</Text>
        </div>
        <Form
          layout="vertical"
          onFinish={handleSubmit}
          initialValues={{
            phone: '+7',
            product: product.title,
            orderDt: dayjs().toISOString(),
            amount: product.price,
          }}
          form={form}
          style={{
            marginTop: "10px",
          }}
        >
          <Form.Item name="firstName" label="Имя" rules={[OrdersFieldRules.Required, OrdersFieldRules.ClientName]}>
            <Input
              placeholder="Имя"
              style={{
                height: "36px",
                backgroundColor: "#faf7eeff",
              }}
            />
          </Form.Item>
          <Form.Item name="lastName" label="Фамилия" rules={[OrdersFieldRules.Required, OrdersFieldRules.ClientName]}>
            <Input
              placeholder="Фамилия"
              style={{
                height: "36px",
                backgroundColor: "#faf7eeff",
              }}
            />
          </Form.Item>
          <Form.Item
            name="phone"
            label="Номер телефона"
            rules={[OrdersFieldRules.Required, OrdersFieldRules.PhoneNum]}
          >
            <Input
              value={phone}
              placeholder="+7 (777) 123-45-67"
              onChange={handlePhoneChange}
              maxLength={18}
              style={{
                height: "36px",
                backgroundColor: "#faf7eeff",
              }}
            />
          </Form.Item>
          <Divider />
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: "20px"}}>
            <Text strong style={{ fontSize: "18px", padding: "6px 14px", }}>
              К оплате:
            </Text>
            <Text
              style={{
                fontSize: "18px",
                padding: "6px 14px",
                backgroundColor: "#edc56eff",
                borderRadius: "6px",
                fontWeight: 600,
              }}
            >
               {product.price.toLocaleString('ru-RU')} KZT
            </Text>
          </div>
          <Divider />
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              style={{
                width: "100%",
                height: "36px",
                backgroundColor: "#edc56eff",
                color: "#000000",
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}
            >
              <CreditCardOutlined /> Оплатить (Kaspi)
            </Button>

            <Button
              onClick={() => navigate(-1)}
              style={{
                width: "100%",
                height: "36px",
                backgroundColor: "#faf7eeff",
                color: "#000000",
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}
            >
              <LeftOutlined /> Назад
            </Button>
          </div>

          <Form.Item name="product" hidden={true}></Form.Item>
          <Form.Item name="orderDt" hidden={true}></Form.Item>
          <Form.Item name="amount" hidden={true}></Form.Item>
        </Form>
      </Card>
    </div>
  );
}