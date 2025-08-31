import React, { useState } from 'react';
import { Form, InputNumber, Button, Card, Typography, message, Select } from 'antd';
import { SwapOutlined } from '@ant-design/icons';
import { useMutation } from '@apollo/client/react';
import { TRANSFER_STOCK } from '@/apollo';
import styles from './ProductDrawer.module.css';

const { Title } = Typography;
const { Option } = Select;

interface Product {
  id: string;
  name: string;
  sku: string;
  warehouse: string;
  stock: number;
  demand: number;
}

interface Warehouse {
  code: string;
  name: string;
  city: string;
  country: string;
}

interface TransferStockFormProps {
  product: Product;
  warehouses: Warehouse[];
  onSuccess: () => void;
}

const TransferStockForm: React.FC<TransferStockFormProps> = ({ product, warehouses, onSuccess }) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const [transferStock] = useMutation(TRANSFER_STOCK, {
    onCompleted: () => {
      message.success('Stock transferred successfully!');
      form.resetFields();
      onSuccess();
      setLoading(false);
    },
    onError: (error: any) => {
      message.error(`Failed to transfer stock: ${error.message}`);
      setLoading(false);
    }
  });

  const handleSubmit = async (values: { to: string; qty: number }) => {
    setLoading(true);
    try {
      await transferStock({
        variables: {
          id: product.id,
          from: product.warehouse,
          to: values.to,
          qty: values.qty
        }
      });
    } catch (error) {
      console.error('Transfer stock error:', error);
      setLoading(false);
    }
  };

  const availableWarehouses = warehouses.filter(w => w.code !== product.warehouse);

  return (
    <Card
      size="small"
      title={
        <Title level={5} className={styles.formTitle}>
          <SwapOutlined /> Transfer Stock
        </Title>
      }
      className={styles.formCard}
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
      >
        <Form.Item
          label="From Warehouse"
          className={styles.formItem}
        >
          <Select value={product.warehouse} disabled>
            <Option value={product.warehouse}>{product.warehouse}</Option>
          </Select>
        </Form.Item>

        <Form.Item
          label="To Warehouse"
          name="to"
          rules={[
            { required: true, message: 'Please select destination warehouse' }
          ]}
          className={styles.formItem}
        >
          <Select placeholder="Select destination warehouse">
            {availableWarehouses.map(warehouse => (
              <Option key={warehouse.code} value={warehouse.code}>
                {warehouse.code} - {warehouse.name}
              </Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item
          label="Transfer Quantity"
          name="qty"
          rules={[
            { required: true, message: 'Please enter transfer quantity' },
            { type: 'number', min: 1, message: 'Quantity must be at least 1' },
            { 
              type: 'number', 
              max: product.stock, 
              message: `Quantity cannot exceed available stock (${product.stock})` 
            }
          ]}
          className={styles.formItem}
        >
          <InputNumber
            style={{ width: '100%' }}
            placeholder="Enter quantity to transfer"
            max={product.stock}
            formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
            parser={(value) => Number(value!.replace(/\$\s?|(,*)/g, ''))}
          />
        </Form.Item>

        <div style={{ fontSize: '12px', color: '#8c8c8c', marginBottom: '16px' }}>
          Available stock: {product.stock.toLocaleString()} units
        </div>

        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            loading={loading}
            className={styles.submitButton}
          >
            Transfer Stock
          </Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default TransferStockForm;
