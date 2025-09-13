import React from 'react';
import {StyleSheet, View} from 'react-native';
import {Checkbox, IconButton, List, Text} from 'react-native-paper';
import {Task} from '../types';

type Props = {
  task: Task;
  onToggle: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
};

const TaskItem: React.FC<Props> = ({task, onToggle, onEdit, onDelete}) => {
  const dueStr = new Date(task.dueAt).toLocaleString();
  return (
    <List.Item
      title={task.title}
      description={() => (
        <View>
          {task.description ? <Text>{task.description}</Text> : null}
          <Text>Due: {dueStr}  •  Priority: {task.priority}</Text>
          <Text>Status: {task.completed ? 'Completed' : 'Pending'}</Text>
        </View>
      )}
      left={() => (
        <Checkbox status={task.completed ? 'checked' : 'unchecked'} onPress={() => onToggle(task.id)} />
      )}
      right={() => (
        <View style={styles.actions}>
          <IconButton icon="pencil" onPress={() => onEdit(task)} />
          <IconButton icon="delete" onPress={() => onDelete(task.id)} />
        </View>
      )}
    />
  );
};

const styles = StyleSheet.create({
  actions: {flexDirection: 'row', alignItems: 'center'},
});

export default TaskItem;
