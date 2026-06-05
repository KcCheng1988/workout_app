import { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import {
  createSession,
  getOrCreateExercise,
  insertLog,
  searchExercises,
  Exercise,
} from '../database/queries';

type LoggedSet = {
  exerciseName: string;
  setNumber: number;
  reps: string;
  weight: string;
  feel: string;
};

export default function LogScreen() {
  const [sessionId, setSessionId] = useState<number | null>(null);
  const [exerciseName, setExerciseName] = useState('');
  const [exerciseType, setExerciseType] = useState<'strength' | 'cardio'>('strength');
  const [reps, setReps] = useState('');
  const [weight, setWeight] = useState('');
  const [feel, setFeel] = useState('');
  const [suggestions, setSuggestions] = useState<Exercise[]>([]);
  const [sets, setSets] = useState<LoggedSet[]>([]);

  useEffect(() => {
    if (exerciseName.length > 0) {
      searchExercises(exerciseName).then(setSuggestions).catch(console.error);
    } else {
      setSuggestions([]);
    }
  }, [exerciseName]);

  async function addSet() {
    if (!exerciseName || !reps || !weight || !feel) return;
    try {
      let currentSessionId = sessionId;
      if (!currentSessionId) {
        const today = new Date().toISOString().split('T')[0];
        currentSessionId = await createSession(today);
        setSessionId(currentSessionId);
      }
      const exerciseId = await getOrCreateExercise(exerciseName, exerciseType);
      const setsForExercise = sets.filter((s) => s.exerciseName === exerciseName);
      const setNumber = setsForExercise.length + 1;
      await insertLog(
        currentSessionId,
        exerciseId,
        setNumber,
        parseInt(reps),
        parseFloat(weight),
        feel
      );
      setSets([...sets, { exerciseName, setNumber, reps, weight, feel }]);
      setReps('');
      setWeight('');
      setFeel('');
      setSuggestions([]);
    } catch (error) {
      console.error('Failed to save set:', error);
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Log Workout</Text>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Exercise</Text>
        <TextInput
          style={styles.input}
          value={exerciseName}
          onChangeText={setExerciseName}
          placeholder="e.g. Bench Press"
        />
        {suggestions.length > 0 && (
          <View style={styles.suggestions}>
            {suggestions.map((s) => (
              <TouchableOpacity
                key={s.id}
                style={styles.suggestionItem}
                onPress={() => {
                  setExerciseName(s.name);
                  setExerciseType(s.type as 'strength' | 'cardio');
                  setSuggestions([]);
                }}
              >
                <Text style={styles.suggestionText}>{s.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Type</Text>
        <View style={styles.toggleRow}>
          {(['strength', 'cardio'] as const).map((option) => (
            <TouchableOpacity
              key={option}
              style={[styles.toggleButton, exerciseType === option && styles.toggleButtonActive]}
              onPress={() => setExerciseType(option)}
            >
              <Text style={[styles.toggleButtonText, exerciseType === option && styles.toggleButtonTextActive]}>
                {option.charAt(0).toUpperCase() + option.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.row}>
        <View style={[styles.inputGroup, { flex: 1 }]}>
          <Text style={styles.label}>Reps</Text>
          <TextInput
            style={styles.input}
            value={reps}
            onChangeText={setReps}
            placeholder="10"
            keyboardType="numeric"
          />
        </View>
        <View style={[styles.inputGroup, { flex: 1 }]}>
          <Text style={styles.label}>Weight (kg)</Text>
          <TextInput
            style={styles.input}
            value={weight}
            onChangeText={setWeight}
            placeholder="80"
            keyboardType="numeric"
          />
        </View>
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Feel</Text>
        <View style={styles.toggleRow}>
          {(['easy', 'moderate', 'hard'] as const).map((option) => (
            <TouchableOpacity
              key={option}
              style={[styles.toggleButton, feel === option && styles.toggleButtonActive]}
              onPress={() => setFeel(option)}
            >
              <Text style={[styles.toggleButtonText, feel === option && styles.toggleButtonTextActive]}>
                {option.charAt(0).toUpperCase() + option.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <TouchableOpacity style={styles.addButton} onPress={addSet}>
        <Text style={styles.addButtonText}>Add Set</Text>
      </TouchableOpacity>

      {sets.length > 0 && (
        <View style={styles.setsList}>
          <Text style={styles.setsTitle}>This Session</Text>
          {sets.map((set, index) => (
            <View key={index} style={styles.setRow}>
              <Text style={styles.setExercise}>{set.exerciseName}</Text>
              <Text style={styles.setDetail}>
                Set {set.setNumber} — {set.reps} reps @ {set.weight}kg — {set.feel}
              </Text>
            </View>
          ))}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingTop: 60,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#333',
    marginBottom: 24,
  },
  inputGroup: {
    gap: 4,
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
    backgroundColor: '#f5f5f5',
  },
  suggestions: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    backgroundColor: '#fff',
    marginTop: 2,
  },
  suggestionItem: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  suggestionText: {
    fontSize: 16,
    color: '#333',
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  toggleRow: {
    flexDirection: 'row',
    gap: 8,
  },
  toggleButton: {
    flex: 1,
    padding: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ccc',
    alignItems: 'center',
  },
  toggleButtonActive: {
    backgroundColor: '#2f80ed',
    borderColor: '#2f80ed',
  },
  toggleButtonText: {
    color: '#333',
    fontWeight: '600',
  },
  toggleButtonTextActive: {
    color: '#fff',
  },
  addButton: {
    backgroundColor: '#2f80ed',
    borderRadius: 8,
    padding: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  setsList: {
    marginTop: 24,
  },
  setsTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
    marginBottom: 12,
  },
  setRow: {
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
  },
  setExercise: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  setDetail: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
});
