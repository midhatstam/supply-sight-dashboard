import React, { useState } from 'react';
import { Form, InputNumber, Button, Card, Typography, message } from 'antd';
import { EditOutlined } from '@ant-design/icons';
import { useMutation } from '@apollo/client/react';
import { UPDATE_DEMAND } from '@/apollo';
import styles from './ProductDrawer.module.css';

const { Title } = Typography;

interface Product {
  id: string;
  name: string;
  sku: string;
  warehouse: string;
  stock: number;
  demand: number;
}

interface UpdateDemandFormProps {
  product: Product;
  onSuccess: () => void;
}

const UpdateDemandForm: React.FC<UpdateDemandFormProps> = ({ product, onSuccess }) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const [updateDemand] = useMutation(UPDATE_DEMAND, {
    onCompleted: () => {
      message.success('Demand updated successfully!');
      onSuccess();
      setLoading(false);
    },
    onError: (error: any) => {
      message.error(`Failed to update demand: ${error.message}`);
      setLoading(false);
    }
  });

  const handleSubmit = async (values: { demand: number }) => {
    console.log('UpdateDemandForm handleSubmit called with:', values);
    console.log('Product ID:', product.id, 'Type:', typeof product.id);
    setLoading(true);
    try {
      console.log('Calling updateDemand mutation with variables:', {
        id: product.id,
        demand: values.demand
      });
      const result = await updateDemand({
        variables: {
          id: product.id,
          demand: values.demand
        }
      });
      console.log('Mutation result:', result);
    } catch (error) {
      console.error('Update demand error:', error);
      setLoading(false);
    }
  };

  return (
    <Card
      size="small"
      title={
        <Title level={5} className={styles.formTitle}>
          <EditOutlined /> Update Demand
        </Title>
      }
      className={styles.formCard}
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
        initialValues={{ demand: product.demand }}
      >
        <Form.Item
          label="New Demand Quantity"
          name="demand"
          rules={[
            { required: true, message: 'Please enter demand quantity' },
            { type: 'number', min: 0, message: 'Demand must be a positive number' }
          ]}
          className={styles.formItem}
        >
          <InputNumber
            style={{ width: '100%' }}
            placeholder="Enter new demand"
            formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
            parser={(value) => value!.replace(/\$\s?|(,*)/g, '')}
          />
        </Form.Item>

        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            loading={loading}
            className={styles.submitButton}
          >
            Update Demand
          </Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default UpdateDemandForm;