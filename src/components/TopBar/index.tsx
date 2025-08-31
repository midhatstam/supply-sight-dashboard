import React from 'react';
import { Layout, Space, Typography, Avatar, Button } from 'antd';
import { DashboardOutlined, CalendarOutlined } from '@ant-design/icons';
import styles from './TopBar.module.css';

const { Header } = Layout;
const { Title } = Typography;

interface TopBarProps {
  selectedRange: string;
  onRangeChange: (range: string) => void;
}

const TopBar: React.FC<TopBarProps> = ({ selectedRange, onRangeChange }) => {
  const ranges = [
    { key: '7d', label: '7d' },
    { key: '14d', label: '14d' },
    { key: '30d', label: '30d' }
  ];

  return (
    <Header className={styles.header}>
      <Space size="large" align="center">
        <Avatar 
          size={48}
          icon={<DashboardOutlined />}
          className={styles.avatar}
        />
        <div>
          <Title 
            level={2} 
            className={styles.title}
          >
            SupplySight
          </Title>
        </div>
      </Space>

      <Space size="middle" align="center">
        <CalendarOutlined 
          className={styles.calendarIcon}
        />
        <Space size="small">
          {ranges.map((range) => (
            <Button
              key={range.key}
              type={selectedRange === range.key ? 'primary' : 'default'}
              size="middle"
              onClick={() => onRangeChange(range.key)}
              className={styles.dateChip}
            >
              {range.label}
            </Button>
          ))}
        </Space>
      </Space>
    </Header>
  );
};

export default TopBar;
