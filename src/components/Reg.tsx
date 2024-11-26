/* eslint-disable react-refresh/only-export-components */
import { Box, Button, Input, VStack } from '@chakra-ui/react'
import { Field } from './ui/field';
import {SubmitHandler, useForm} from 'react-hook-form' 
import { FC, useContext} from 'react';
import { observer } from 'mobx-react-lite'
import { Context } from '../main';
import { useNavigate } from 'react-router-dom';
import { CreateParticipant } from '../models/CreateParticipant';

const style = {
    display: 'flex',
    justifyContent: 'center'
}

const Reg: FC = () => {
    const {store} = useContext(Context)
    const navigate = useNavigate()
    const {
        register,
        handleSubmit,
        formState: {errors}
      } = useForm<CreateParticipant>({
      })
    
      const submit: SubmitHandler<CreateParticipant> = (data) => {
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