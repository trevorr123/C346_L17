
import React from 'react';
import { View, StyleSheet } from 'react-native';
import Boat from './Boat';

export default function App() {
    return (
        <View style={styles.container}>
            <Boat />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F7FAFC',
    },
});
