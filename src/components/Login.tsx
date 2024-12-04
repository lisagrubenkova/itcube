/* eslint-disable react-refresh/only-export-components */
import { Box, Button, Input, VStack, Text } from '@chakra-ui/react'
import { Field } from './ui/field';
import {SubmitHandler, useForm} from 'react-hook-form' 
import {  useContext, useState } from 'react';
import { observer } from 'mobx-react-lite'
import { Context } from '../main'
import { CreateAdmin } from '@/models/CreateAdmin';
import { PasswordInput } from './ui/password-input';
import { useNavigate } from 'react-router-dom';
import NavBar from './NavBar';


const style = {
    display: 'flex',
    justifyContent: 'center'
}



const Login = () => {
    const [showError, setShowError] = useState(false)
    const {store} = useContext(Context)
    const navigate = useNavigate()
    const {
        register,
        handleSubmit,
      } = useForm<CreateAdmin>()
    
      const submit: SubmitHandler<CreateAdmin> = async (data) => {
        const response = await store.login(data.username, data.password)
        if (response.status == 200) {
            navigate('/events')
        } else {
            setShowError(true)
    }
    }
  return (
    <Box h='100vh' bgGradient='to-bl' gradientFrom="lavender" gradientVia="lavender" gradientTo="red.200">
    <NavBar/>
        <form onSubmit={handleSubmit(submit)} style={style}>
            <VStack gap="1" w="50%">
            <Field label='Имя'>
                <Input variant='flushed' borderColor='pink.200' colorPalette='pink' {...register('username', {required: true})}/>
            </Field>
            <Field label='Пароль'>
                <PasswordInput variant='flushed' colorPalette='pink' {...register('password', {required: true})}/>
            </Field>
            {showError && <Text fontSize='12px' color='tomato'>Неправильный логин или пароль</Text>}
            <Button type="submit">Войти</Button>
            </VStack>
        </form>
    </Box>
  )
}

export default observer(Login)