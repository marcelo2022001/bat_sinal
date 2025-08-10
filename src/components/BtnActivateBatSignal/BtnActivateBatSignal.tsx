import React, { useState } from 'react';
import { Pressable, Text } from 'react-native';
import { styles } from './BtnActivateBatSignalStyle';
import { useNavigation } from '@react-navigation/native';

import * as Clipboard from 'expo-clipboard';

export function BatButton() {
    const [pass, setPass] = useState('');
    const navigation = useNavigation();

    function goToRegister() {
        navigation.navigate('Register');
    }

    return (
        <>
            <Pressable
                onPress={goToRegister}
                style={styles.buttonGenerate}
            >
                <Text style={styles.Text}>Ativar Bat-Sinal</Text>
            </Pressable>
        </>
    );
}