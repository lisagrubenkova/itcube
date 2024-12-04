/* eslint-disable react-refresh/only-export-components */
import { Box, Button, Input, VStack, Text } from '@chakra-ui/react'
import { Field } from './ui/field';
import {SubmitHandler, useForm} from 'react-hook-form' 
import {useContext, useState } from 'react';
import { observer } from 'mobx-react-lite'
import { Context } from '../main'
import { CreateAdmin } from '@/models/CreateAdmin';
import { useNavigate } from 'react-router-dom';
import { PasswordInput } from './ui/password-input';
import NavBar from './NavBar';

const style = {
    display: 'flex',
    justifyContent: 'center'
}



const RegAdmin = () => {
    const [showError, setShowError] = useState(false)
    const {store} = useContext(Context)
    const navigate = useNavigate()
    const {
        register,
        handleSubmit,
      } = useForm<CreateAdmin>()
    
      const submit: SubmitHandler<CreateAdmin> = async (data) => {
            const response = await store.registrationAdmin(data)
            if (response.status == 200) {
                navigate('/login')
            } else {
                setShowError(true)
            }
      }
  return (
    <Box>
        <NavBar/>
        <form onSubmit={handleSubmit(submit)} style={style}>
            <VStack gap="2" w="45%">
            <Field label='Имя'>
                <Input {...register('username', {required: true})}/>
            </Field>
            <Field label='Пароль'>
                <PasswordInput {...register('password', {required: true})}/>
            </Field>
            <Field label='Секретный ключ'>
            <PasswordInput {...register('auth_key', {required: true})}/>
            { showError && <Text fontSize='12px' color='tomato'> Неправильный ключ</Text>} 
            </Field>
            <Button type="submit">Зарегистрироваться</Button>
            </VStack>
        </form>
    </Box>
  )
}

export default observer(RegAdmin)