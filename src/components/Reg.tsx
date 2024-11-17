/* eslint-disable react-refresh/only-export-components */
import { Box, Button, Input, VStack } from '@chakra-ui/react'
import { Field } from './ui/field';
import {SubmitHandler, useForm} from 'react-hook-form' 
import { FC, useContext} from 'react';
import { observer } from 'mobx-react-lite'
// import axios from 'axios';
// import { API_URL } from '../http/index';
import { Context } from '../main';
import { useNavigate } from 'react-router-dom';

const style = {
    display: 'flex',
    justifyContent: 'center'
}

interface CreateParticipant {
    phone_number: string;
    date_of_birth: string;
    tg_username: string;
    type: string;
    second_name: string | null;
    first_name: string;
    last_name: string;
    is_vip: boolean | null;
    place_of_study_or_work: string;
}

const Reg: FC = () => {
    const {store} = useContext(Context)
    const navigate = useNavigate()
    const {
        register,
        handleSubmit,
        formState: {errors}
      } = useForm<CreateParticipant>({
        defaultValues: {
            is_vip: false
        }
      })
    
      const submit: SubmitHandler<CreateParticipant> = (data) => {
        
        // console.log(JSON.stringify(data));
        // await axios.post(`${API_URL}/user/registration/participant`, data, {withCredentials: true} )
        //   .then(function (response) {
        //     console.log(response.data.url_bot);
        //   })
        //   .catch(function (error) {
        //     console.log(error);
        //   });
        store.registrationParticipant(data)
        navigate('/boturl')
      }
  return (
    <Box>
        <form onSubmit={handleSubmit(submit)} style={style}>
            <VStack gap="1" w="50%">
            <Field label='Номер телефона'
                invalid={!!errors.phone_number}
                errorText={errors.phone_number?.message}>
                <Input {...register('phone_number', {required: 'Введите номер телефона'})}/>
            </Field>
            <Field label='Дата рождения'>
                {/* <Input {...register('date_of_birth', {required: true})}/> */}
                <input type='date' {...register('date_of_birth', {required: true})}/>
            </Field>
            <Field label='Ник в Телеграме'>
                <Input {...register('tg_username', {required: true})}/>
            </Field>
            <Field label='Тип'>
            <Input {...register('type', {required: true})}/>
            </Field>
            <Field label='Имя'>
                <Input {...register('first_name', {required: true})}/>
            </Field>
            <Field label='Фамилия' 
                invalid={!!errors.last_name}
                errorText={errors.last_name?.message}>
                <Input {...register('last_name', {required: "Введите фамилию"})}/>
            </Field>
            <Field label='Отчество'>
                <Input {...register('second_name', {required: false})}/>
            </Field>
            <Field label='Место работы/учебы'>
                <Input {...register('place_of_study_or_work', {required: true})}/>
            </Field>
            <Button type="submit">Зарегистрироваться</Button>
            </VStack>
        </form>
    </Box>
  )
}

export default observer(Reg)