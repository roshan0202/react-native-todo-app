import React, {useMemo, useState} from 'react';
import {Platform, StyleSheet, View} from 'react-native';
import {Appbar, Button, HelperText, SegmentedButtons, TextInput} from 'react-native-paper';
import DateTimePicker from '@react-native-community/datetimepicker';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList} from '../navigation/RootNavigator';
import {useTasks} from '../context/TasksContext';
import {Task} from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'EditTask'>;

const priorities = ['Low', 'Medium', 'High'] as const;

const EditTaskScreen: React.FC<Props> = ({route, navigation}) => {
  const {tasks, addTask, updateTask} = useTasks();
  const existing: Task | undefined = useMemo(() => {
    const id = route.params?.taskId;
    return tasks.find(t => t.id === id);
  }, [route.params, tasks]);

  const [title, setTitle] = useState(existing?.title ?? '');
  const [description, setDescription] = useState(existing?.description ?? '');
  const [dueAt, setDueAt] = useState<Date>(existing ? new Date(existing.dueAt) : new Date(Date.now() + 60*60*1000));
  const [priority, setPriority] = useState<typeof priorities[number]>(existing?.priority ?? 'Medium');
  const [showPicker, setShowPicker] = useState(false);

  const hasErrors = !title.trim();

  const onSave = async () => {
    if (hasErrors) return;
    if (existing) {
      const updated: Task = {...existing, title: title.trim(), description: description.trim(), dueAt: dueAt.toISOString(), priority, updatedAt: new Date().toISOString()};
      await updateTask(updated);
    } else {
      await addTask({title: title.trim(), description: description.trim(), dueAt: dueAt.toISOString(), priority});
    }
    navigation.goBack();
  };

  return (
    <View style={{flex: 1}}>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => navigation.goBack()} />
        <Appbar.Content title={existing ? 'Edit Task' : 'New Task'} />
        <Appbar.Action icon="content-save" onPress={onSave} disabled={hasErrors} />
      </Appbar.Header>

      <View style={styles.form}>
        <TextInput label="Title" value={title} onChangeText={setTitle} style={styles.input} />
        <HelperText type="error" visible={hasErrors}>Title is required</HelperText>

        <TextInput
          label="Description"
          value={description}
          onChangeText={setDescription}
          style={styles.input}
          multiline
          numberOfLines={3}
        />

        <Button onPress={() => setShowPicker(true)} mode="outlined" style={styles.input}>
          Due: {dueAt.toLocaleString()}
        </Button>
        {showPicker && (
          <DateTimePicker
            value={dueAt}
            mode="datetime"
            onChange={(e, date) => {
              if (Platform.OS !== 'ios') setShowPicker(false);
              if (date) setDueAt(date);
            }}
          />
        )}

        <SegmentedButtons
          value={priority}
          onValueChange={(v) => setPriority(v as any)}
          buttons={[
            {value: 'Low', label: 'Low'},
            {value: 'Medium', label: 'Medium'},
            {value: 'High', label: 'High'},
          ]}
          style={{marginTop: 8}}
        />

        <Button mode="contained" onPress={onSave} style={{marginTop: 24}} disabled={hasErrors}>
          Save
        </Button>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  form: {padding: 16},
  input: {marginVertical: 8},
});

export default EditTaskScreen;
