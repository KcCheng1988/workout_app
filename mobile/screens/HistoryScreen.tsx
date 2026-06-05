import { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet } from 'react-native';
import { getSessions, getLogsBySession, Session, LogWithExercise } from '../database/queries';

export default function HistoryScreen() {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [selectedSessionId, setSelectedSessionId] = useState<number | null>(null);
  const [sessionLogs, setSessionLogs] = useState<{ [sessionId: number]: LogWithExercise[] }>({});
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadSessions();
  }, []);

  async function loadSessions() {
    try {
      const data = await getSessions();
      setSessions(data);
    } catch (error) {
      console.error('Failed to load sessions:', error);
    }
  }

  async function onRefresh() {
    setRefreshing(true);
    await loadSessions();
    setRefreshing(false);
  }

  async function handleSelect(id: number) {
    if (selectedSessionId === id) {
      setSelectedSessionId(null);
      return;
    }
    setSelectedSessionId(id);
    if (!sessionLogs[id]) {
      try {
        const logs = await getLogsBySession(id);
        setSessionLogs((prev) => ({ ...prev, [id]: logs }));
      } catch (error) {
        console.error('Failed to load logs:', error);
      }
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>History</Text>
      <FlatList
        data={sessions}
        keyExtractor={(item) => item.id.toString()}
        onRefresh={onRefresh}
        refreshing={refreshing}
        ListEmptyComponent={<Text style={styles.empty}>No sessions logged yet.</Text>}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.sessionRow} onPress={() => handleSelect(item.id)}>
            <Text style={styles.sessionDate}>{item.date}</Text>
            {selectedSessionId === item.id && (
              <View style={styles.logsContainer}>
                {(sessionLogs[item.id] ?? []).length === 0 ? (
                  <Text style={styles.noLogs}>No sets found.</Text>
                ) : (
                  (sessionLogs[item.id] ?? []).map((log) => (
                    <View key={log.id} style={styles.logRow}>
                      <Text style={styles.logExercise}>{log.exerciseName}</Text>
                      <Text style={styles.logDetail}>
                        {log.set_number !== null
                          ? `Set ${log.set_number} — ${log.reps} reps @ ${log.weight}kg — ${log.feel}`
                          : `${log.duration_min} min — ${log.feel}`}
                      </Text>
                    </View>
                  ))
                )}
              </View>
            )}
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#333',
    marginBottom: 16,
  },
  empty: {
    color: '#999',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 40,
  },
  separator: {
    height: 1,
    backgroundColor: '#eee',
  },
  sessionRow: {
    paddingVertical: 14,
  },
  sessionDate: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  logsContainer: {
    marginTop: 8,
    paddingLeft: 12,
    borderLeftWidth: 2,
    borderLeftColor: '#2f80ed',
  },
  noLogs: {
    color: '#999',
    fontSize: 14,
  },
  logRow: {
    marginBottom: 6,
  },
  logExercise: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  logDetail: {
    fontSize: 14,
    color: '#666',
  },
});
