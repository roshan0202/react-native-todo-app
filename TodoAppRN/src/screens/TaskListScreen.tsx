import React, {useMemo, useState} from 'react';
import {FlatList, RefreshControl, StyleSheet, View} from 'react-native';
import {Appbar, Button, FAB, Searchbar, SegmentedButtons, Text} from 'react-native-paper';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList} from '../navigation/RootNavigator';
import {useAuth} from '../context/AuthContext';
import {useTasks} from '../context/TasksContext';
import TaskItem from '../components/TaskItem';
import {Task} from '../types';
import {sortTasks} from '../utils/sort';

type Props = NativeStackScreenProps<RootStackParamList, 'Tasks'>;

const TaskListScreen: React.FC<Props> = ({navigation}) => {
  const {logout} = useAuth();
  const {tasks, loading, toggleTask, deleteTask} = useTasks();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<'all' | 'pending' | 'completed'>('all');

  const filtered = useMemo(() => {
    let list = tasks;
    if (query) {
      const q = query.toLowerCase();
      list = list.filter(t => t.title.toLowerCase().includes(q) || (t.description ?? '').toLowerCase().includes(q));
    }
    if (filter !== 'all') {
      list = list.filter(t => filter === 'completed' ? t.completed : !t.completed);
    }
    return [...list].sort(sortTasks);
  }, [tasks, query, filter]);

  const renderItem = ({item}: {item: Task}) => (
    <TaskItem
      task={item}
      onToggle={toggleTask}
      onEdit={(task) => navigation.navigate('EditTask', {taskId: task.id})}
      onDelete={deleteTask}
    />
  );

  return (
    <View style={{flex: 1}}>
      <Appbar.Header>
        <Appbar.Content title="My Tasks" />
        <Appbar.Action icon="logout" onPress={logout} />
      </Appbar.Header>

      <View style={styles.searchRow}>
        <Searchbar placeholder="Search tasks..." value={query} onChangeText={setQuery} style={{flex: 1}} />
      </View>

      <SegmentedButtons
        value={filter}
        onValueChange={(v) => setFilter(v as any)}
        buttons={[
          {value: 'all', label: 'All'},
          {value: 'pending', label: 'Pending'},
          {value: 'completed', label: 'Completed'},
        ]}
        style={{margin: 12}}
      />

      {loading ? (
        <Text style={{textAlign: 'center', marginTop: 24}}>Loading...</Text>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          refreshControl={<RefreshControl refreshing={false} onRefresh={() => {}} />}
          contentContainerStyle={{paddingBottom: 100}}
          ListEmptyComponent={<Text style={{textAlign: 'center', marginTop: 48}}>No tasks yet. Tap + to add.</Text>}
        />
      )}

      <FAB icon="plus" style={styles.fab} onPress={() => navigation.navigate('EditTask')} />
    </View>
  );
};

const styles = StyleSheet.create({
  fab: {position: 'absolute', right: 16, bottom: 16},
  searchRow: {flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingTop: 12},
});

export default TaskListScreen;
