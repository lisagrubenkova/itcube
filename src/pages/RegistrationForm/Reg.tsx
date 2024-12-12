import { SubmitHandler, useForm } from 'react-hook-form'
import './Reg.css'
import logo from './imgs/logo.png'
import qr from './imgs/qr.png'
import { CreateParticipant } from '../../models/CreateParticipant'
import AuthService from '../../services/AuthService'
import { useState } from 'react'


const Reg = () => {
  const [sent, setSent] = useState(false)

  const {
    register,
    handleSubmit,
    formState
  } = useForm<CreateParticipant>({
    mode: 'onChange'
  })

  const phoneError = formState.errors['phone_number']?.message
  const dateError = formState.errors['date_of_birth']?.message
  const tgError = formState.errors['tg_username']?.message
  const nameError = formState.errors['first_name']?.message
  const secNameError = formState.errors['second_name']?.message
  const lastNameError = formState.errors['last_name']?.message
  const workPlaceError = formState.errors['place_of_study_or_work']?.message
  const typeError = formState.errors['type']?.message

  const submit: SubmitHandler<CreateParticipant> = async (data) => {
    try {
    const response = await AuthService.registrationParticipant(data)
    if (response.status == 200 || response.status == 409) {
      setSent(true)
    } } catch (e) {
      if (e.status == 409) {
        setSent(true)
      } 
    }
  }

  return (
    !sent ? (
    <div style={{background: 'black'}}>
    <div className='banner'>
    <img src={logo} className='App-logo'/>
    <a href='#form'>
    <button className='banner-button'>Зарегистрироваться!</button>
    </a>
    </div>
    <div className='form-container'>
    <div id='form' className='form'>
      <form autoComplete='off' onSubmit={handleSubmit(submit)} className='form'>
              <div className={phoneError ? 'inputWrongGroup' : 'inputGroup'}>
          <input
          className={phoneError ? 'inputWrong' : 'input'}
            type="tel"
            id="phone"
            placeholder=" "
            {...register('phone_number', {required: 'Введите номер телефона', pattern: {
              value: /^(7)(\d{10})$/,
              message: 'Введите номер в формате: 7XXXXXXXXXX'
            }})}
          />
          <label htmlFor="phone" className='label' >
            Номер телефона
          </label>
          { phoneError && <p className='errorText'>{phoneError}</p>}
        </div>
        <div className={dateError ? 'inputWrongGroup' : 'inputGroup'}>
          <input
          className={dateError ? 'inputWrong' : 'input'}
            type="date"
            id="birthDate"
            placeholder=' '
            {...register('date_of_birth', {required: 'Введите дату рождения'})}
          />
          <label htmlFor="birthDate" className='label'>
            Дата рождения
          </label>
          { dateError && <p className='errorText'>{dateError}</p>}
        </div>

        <div className={tgError ? 'inputWrongGroup' : 'inputGroup'}>
          <input
          className={tgError ? 'inputWrong' :'input' }
            type="text"
            placeholder=" "
            {...register('tg_username', {required: 'Введите ник',
              pattern: {
                value: /^[a-zA-Z0-9_]{5,32}$/,
                message: 'Введите ник без дополнительных символов'
              }
            })}
          />
           <label className='label'>
            Ник в Telegram
          </label>
          { tgError && <p className='errorText'>{tgError}</p>}
        </div>

        <div className={nameError ? 'inputWrongGroup' : 'inputGroup'}>
          <input autoComplete='off' className={nameError ? 'inputWrong' : 'input' } type="text" id="firstName" placeholder=" "{...register('first_name', {required: 'Введите имя',
          pattern: {
            value: /^[А-ЯЁа-яё]/,
            message: 'Введите корректные данные'
          }
          })}/>
          <label htmlFor="firstName" className='label'>
            Имя
          </label>
          { nameError && <p className='errorText'>{nameError}</p>}
        </div>

        <div className={lastNameError ? 'inputWrongGroup' : 'inputGroup'}>
          <input autoComplete='off' className={lastNameError ? 'inputWrong' : 'input' } type="text" id="lastName" placeholder=" " {...register('last_name', {required: "Введите фамилию",
            pattern: {
              value: /^[А-ЯЁа-яё]/,
              message: 'Введите корректные данные'
            }
          })}/>
          <label htmlFor="lastName" className='label'>
            Фамилия
          </label>
          { lastNameError && <p className='errorText'>{lastNameError}</p>}
        </div>

        <div className={secNameError ? 'inputWrongGroup' : 'inputGroup'}>
          <input className={secNameError ? 'inputWrong' : 'input' }  type="text" id="middleName" placeholder=" " {...register('second_name', {required: false,
             pattern: {
              value: /^[А-ЯЁа-яё]/,
              message: 'Введите корректные данные'
            }
          })}/>
          <label htmlFor="middleName" className='label'>
            Отчество
          </label>
          { secNameError && <p className='errorText'>{secNameError}</p>}
        </div>

        <div className={typeError ? 'inputWrongGroup' : 'inputGroup'}>
          <select id="participantType" className={typeError ? 'selectWrong' : 'select'} {...register('type', {required: 'Выберите тип'})}>
            <option className='option' value="" disabled selected>
              Тип участника
            </option>
            <option className='option' value="schoolboy">Школьник</option>
            <option className='option' value="adult">Взрослый</option>
            <option className='option' value="schoolboy">Студент</option>
          </select>
          <label style={{display:'none'}} htmlFor="participantType" className='label'>
            Тип участника
          </label>
          { typeError && <p className='errorText'>{typeError}</p>}
        </div>

        <div className={workPlaceError ? 'inputWrongGroup' : 'inputGroup'}>
          <input className={workPlaceError ? 'inputWrong' : 'input' }  type="text" id="workPlace" placeholder=" " {...register('place_of_study_or_work', {required: 'Введите место работы или учебы'})}/>
          <label htmlFor="workPlace" className='label'>
            Место работы/учёбы
          </label>
          {workPlaceError && <p className='errorText'>{workPlaceError}</p>}
        </div>

        <button type="submit" className='button'>
          Отправить
        </button>
      </form>
      </div>
    </div>
    <p className='contacts'>Возникли проблемы? </p>
    <div className='contacts'>
    
      <div className='contacts-columns'>
      <p>Напишите:</p>
      <a href='https://t.me/adm_it_cube'>@adm_it_cube</a>
      <a href='https://t.me/ad_itcube'>@ad_itcube</a>
      </div>
      <div  className='contacts-columns'>
      <p>Или позвоните:</p>
      <a href='tel:+79135043377'>+7 913 504 3377</a>
      <a href='tel:+79135043300'>+7 913 504 3300</a>
      </div>
    </div>
    </div> )
    : (
      <div>
        <div className='qr-container'>
          <p className='text'>Спасибо за регистрацию!</p>
          <div className='qr-img-container'>
          <img src={qr} className='qr-img'/>
          </div>
          <a href='https://t.me/it_cube_events_bot' className='tg-link'>ссылка на ТГ-бота</a>
        </div>
      </div>
    )
  )
}

export default Reg