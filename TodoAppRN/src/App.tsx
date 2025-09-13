import React from 'react';
import {PaperProvider} from 'react-native-paper';
import RootNavigator from './navigation/RootNavigator';
import {AuthProvider} from './context/AuthContext';
import {TasksProvider} from './context/TasksContext';

const App: React.FC = () => {
  return (
    <PaperProvider>
      <AuthProvider>
        <TasksProvider>
          <RootNavigator />
        </TasksProvider>
      </AuthProvider>
    </PaperProvider>
  );
};

export default App;
