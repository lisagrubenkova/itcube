/* eslint-disable react-refresh/only-export-components */
import { Box, Button, Input, VStack } from '@chakra-ui/react'
import { Field } from './ui/field';
import {SubmitHandler, useForm} from 'react-hook-form' 
import {useContext } from 'react';
import { observer } from 'mobx-react-lite'
import { Context } from '../main'
// import axios from 'axios';
// import { API_URL } from '../http/index';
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
        // await axios.post(`${API_URL}/user/registration/participant`, data, {withCredentials: true} )
        //   .then(function (response) {
        //     console.log(response.data.url_bot);
        //   })
        //   .catch(function (error) {
        //     console.log(error);
        //   });
        store.registrationAdmin(data)
        navigate('/user/login')
      }
  return (
    <Box>
        <form onSubmit={handleSubmit(submit)} style={style}>
            <VStack gap="1" w="50%">
            <Field label='Номер телефона'>
                <Input {...register('phone_number', {required: true})}/>
            </Field>
            <Field label='Дата рождения'>
                <input type='date' {...register('date_of_birth', {required: true})}/>
            </Field>
            <Field label='Ник в Телеграме'>
                <Input {...register('tg_username', {required: true})}/>
            </Field>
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