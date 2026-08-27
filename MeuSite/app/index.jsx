import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';
import { Link } from 'expo-router';

export default function HomeScreen() {
  const colors = {
    jacarta: '#3A345B',
    queenPink: '#F3C8DD',
    middlePurple: '#D183A9',
    oldLavender: '#71557A',
    brownChocolate: '#4B1535',
    cream: '#FFF8F8',
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={{ flex: 1, backgroundColor: colors.queenPink, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
        <View style={styles.welcomeFrame}>
          <Text style={[styles.title, { color: colors.oldLavender }]}>
            📖 Storybook Diary
          </Text>

          <View style={styles.homeButtons}>
            <Link href="/" asChild>
              <TouchableOpacity style={[styles.button, { backgroundColor: colors.jacarta }]}>
                <Text style={styles.buttonText}>Home</Text>
              </TouchableOpacity>
            </Link>
            <Link href="/chapters" asChild>
              <TouchableOpacity style={[styles.button, { backgroundColor: colors.jacarta }]}>
                <Text style={styles.buttonText}>Chapters</Text>
              </TouchableOpacity>
            </Link>
            <Link href="/create" asChild>
              <TouchableOpacity style={[styles.button, { backgroundColor: colors.jacarta }]}>
                <Text style={styles.buttonText}>Create Chapter</Text>
              </TouchableOpacity>
            </Link>
          </View>

          <Text style={styles.descriptionText}>
            Create and manage your story chapters here
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  welcomeFrame: {
    width: '100%',
    maxWidth: 700,
    borderWidth: 12,
    borderColor: 'white',
    borderRadius: 20,
    padding: 60,
    alignItems: 'center',
    backgroundColor: '#ffffffcc',
  },
  title: {
    fontSize: 48,
    fontWeight: '700',
    marginBottom: 20,
    textAlign: 'center',
  },
  homeButtons: {
    marginTop: 30,
    flexDirection: 'row',
    gap: 20,
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  button: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  descriptionText: {
    fontSize: 18,
    textAlign: 'center',
    marginTop: 30,
    color: '#333',
  },
});
