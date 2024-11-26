/* eslint-disable react-refresh/only-export-components */
import { Box, Button, Input, VStack } from '@chakra-ui/react'
import { Field } from './ui/field';
import {SubmitHandler, useForm} from 'react-hook-form' 
import {useContext } from 'react';
import { observer } from 'mobx-react-lite'
import { Context } from '../main'
import { CreateAdmin } from '@/models/CreateAdmin';
import { useNavigate } from 'react-router-dom';
import { PasswordInput } from './ui/password-input';

const style = {
    display: 'flex',
    justifyContent: 'center'
}



const RegAdmin = () => {
    const {store} = useContext(Context)
    const navigate = useNavigate()
    const {
        register,
        handleSubmit,
      } = useForm<CreateAdmin>()
    
      const submit: SubmitHandler<CreateAdmin> = (data) => {
        store.registrationAdmin(data)
        navigate('/login')
      }
  return (
    <Box>
        <form onSubmit={handleSubmit(submit)} style={style}>
            <VStack gap="1" w="50%">
            <Field label='Имя'>
                <Input {...register('username', {required: true})}/>
            </Field>
            <Field label='Пароль'>
                <PasswordInput {...register('password', {required: true})}/>
            </Field>
            <Field label='Секретный ключ'>
            <PasswordInput {...register('auth_key', {required: true})}/>
            </Field>
            <Button type="submit">Submit</Button>
            </VStack>
        </form>
    </Box>
  )
}

export default observer(RegAdmin)