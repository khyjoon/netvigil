import React from 'react';
import { Dimensions, Image, StyleSheet, Text, View } from 'react-native';
const { width, height } = Dimensions.get('window');

const Scan = () => {
    return (
        <View style={styles.container}>
            {/* Background Image */}
            <Image
                source={require('../../assets/bg/app_bg.jpg')}
                style={styles.background} // fill the entire screen
                resizeMode="cover"
            />
            
            {/* Content */}
            <View style={styles.content}>   
                <Text style={styles.title}>Welcome to Scan!</Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    background: {
        width: width,
        height: height,
        position: 'absolute'    // Put in the background
    },
    container: {
        flex: 1 
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#fff',
    },
});

export default Scan;