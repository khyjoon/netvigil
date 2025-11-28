import React from "react";
import { StyleSheet, Text, View } from "react-native";

const Settings = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Settings Screen</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
    },
});

export default Settings