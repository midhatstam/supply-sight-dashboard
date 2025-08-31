import React from 'react';
import { Form, Input, Select, Button, Space, Badge } from 'antd';
import { SearchOutlined, ClearOutlined } from '@ant-design/icons';
import styles from './FiltersRow.module.css';

const { Option } = Select;

interface Warehouse {
  code: string;
  name: string;
}

interface FiltersRowProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  selectedWarehouse: string;
  onWarehouseChange: (value: string) => void;
  selectedStatus: string;
  onStatusChange: (value: string) => void;
  warehouses: Warehouse[];
  loading: boolean;
}

const FiltersRow: React.FC<FiltersRowProps> = ({
  searchTerm, 
  onSearchChange, 
  selectedWarehouse, 
  onWarehouseChange, 
  selectedStatus, 
  onStatusChange, 
  warehouses,
  loading 
}) => {
  const statusOptions = [
    { value: '', label: 'All Status' },
    { value: 'healthy', label: 'Healthy' },
    { value: 'low', label: 'Low' },
    { value: 'critical', label: 'Critical' }
  ];

  const hasActiveFilters = searchTerm || selectedWarehouse || selectedStatus;
  const activeFiltersCount = [searchTerm, selectedWarehouse, selectedStatus].filter(Boolean).length;

  const clearAllFilters = () => {
    onSearchChange('');
    onWarehouseChange('');
    onStatusChange('');
  };

  return (
    <div className={styles.container}>
      <Form layout="horizontal" className={styles.form}>
        <div className={styles.filtersWrapper}>
          <Space size="middle" className={styles.filtersSpace} wrap>
            <Input
              placeholder="Search by name, SKU, or ID"
              prefix={<SearchOutlined className={styles.searchIcon} />}
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className={styles.searchInput}
              size="large"
              allowClear
            />

            <Select
              placeholder="All Warehouses"
              value={selectedWarehouse || undefined}
              onChange={onWarehouseChange}
              className={styles.warehouseSelect}
              size="large"
              allowClear
              disabled={loading}
            >
              {warehouses.map((warehouse) => (
                <Option key={warehouse.code} value={warehouse.code}>
                  {warehouse.name} ({warehouse.code})
                </Option>
              ))}
            </Select>

            <Select
              placeholder="All Status"
              value={selectedStatus || undefined}
              onChange={onStatusChange}
              className={styles.statusSelect}
              size="large"
              allowClear
            >
              {statusOptions.map((option) => (
                <Option key={option.value} value={option.value}>
                  {option.value === 'healthy' && <Badge status="success" text={option.label} />}
                  {option.value === 'low' && <Badge status="warning" text={option.label} />}
                  {option.value === 'critical' && <Badge status="error" text={option.label} />}
                  {option.value === '' && option.label}
                </Option>
              ))}
            </Select>
          </Space>

          {hasActiveFilters && (
            <Space align="center" className={styles.clearSection}>
              <span className={styles.activeFiltersText}>
                {activeFiltersCount} active filter{activeFiltersCount !== 1 ? 's' : ''}
              </span>
              <Button
                onClick={clearAllFilters}
                icon={<ClearOutlined />}
                size="large"
                type="default"
              >
                Clear All
              </Button>
            </Space>
          )}
        </div>
      </Form>
    </div>
  );
};

export default FiltersRow;
