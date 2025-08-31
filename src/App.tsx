import React from 'react';
import { ApolloProvider } from '@apollo/client/react';
import { client } from '@/apollo';
import Dashboard from '@components/Dashboard';

const App: React.FC = () => {
  return (
    <ApolloProvider client={client}>
      <div className="min-h-screen bg-gray-50">
        <Dashboard />
      </div>
    </ApolloProvider>
  );
};

export default App;
