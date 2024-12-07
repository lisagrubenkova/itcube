import React, { useState } from "react";
import { Box, Button, Text, Flex, Badge, VStack } from "@chakra-ui/react";
import { DialogRoot, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogBody, DialogFooter, DialogCloseTrigger, DialogActionTrigger } from "../components/ui/dialog";
import VisitService from "../services/VisitService";
import { UserInfo } from "../models/response/UserInfo";
import { VisitResponse } from "../models/response/VisitResponse";
import { VisitMarks } from "../models/VisitMarks";
import { Checkbox } from "./ui/checkbox";

interface ParticipantCardProps {
  participant: UserInfo;
  eventId: string;
}

const ParticipantCard: React.FC<ParticipantCardProps> = ({ participant, eventId }) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [visitData, setVisitData] = useState<VisitResponse>(); // Данные посещения

  const [isCame, setIsCame] = useState<boolean>(false);
  const [isMerch, setIsMerch] = useState<boolean>(false);
  

  // Обработчик отправки данных на сервер
  const handleSubmit = async () => {
    const payload: VisitMarks = {
      participant_identification_number: participant.participant_identification_number,
      event_id: eventId,
      is_came: isCame,
      is_merch: isMerch,
    };

    console.log(payload)

    try {
      await VisitService.updateVisit(payload);
      console.log("Данные отправлены:", payload);
    } catch (error) {
      console.error("Ошибка при отправке данных:", error);
    }
  };
  // Функция для обработки "Отметить"
  const handleMarkVisit = async () => {
    try {
      const response = await VisitService.getVisit(String(participant.participant_identification_number), eventId);
      setVisitData(response.data);
      if (response.data.is_came == null) {
        setIsCame(false)
      } else {
      setIsCame(response.data.is_came)
    }
    if (response.data.is_merch == null) {
        setIsMerch(false)
      } else {
      setIsMerch(response.data.is_merch)
      }
    } catch (error) {
      console.error("Ошибка получения данных посещения:", error);
    }
  };

  return (
    <Box
      borderWidth="1px"
      borderRadius="md"
      p={4}
      bg="white"
      shadow="sm"
      transition="box-shadow 0.2s"
      m='4'
      spaceY='2'
    >
      <Flex align="center" justify="space-between">
        <Text>
          <b>{participant.first_name} {participant.second_name} {participant.last_name}</b>
        </Text>
        {participant.is_vip && <Badge size='lg' colorPalette="yellow">VIP</Badge>}
      </Flex>
      <Text fontSize="sm" color="gray.500">
        <b>Комментарий админа: </b>{participant.admin_comment || "Комментарий не указан"}
      </Text>
      <Text fontSize="sm" color="gray.500">
        <b>Номер телефона: </b>{participant.phone_number || "Телефон не указан"}
      </Text>
      <Text fontSize="sm" color="gray.500">
        <b>Тип: </b>{participant.type == 'adult' ? 'Взрослый' : participant.type == 'schoolboy' ? 'Школьник' : participant.type == 'student' ? 'Студент' : 'Не указано'}
      </Text>

      {/* Диалоговое окно */}
      
        <DialogRoot>
        <DialogTrigger asChild> 
        <Button size='md' w='100%' colorPalette='green' onClick={handleMarkVisit}>Отметить посещение и выдачу мерча</Button>
        </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Посещение участника</DialogTitle>
            </DialogHeader>
            <DialogBody>
              {visitData ? (
                <VStack align="start" spaceY={4}>
                <Checkbox
                  checked={isCame}
                  readOnly={isCame}
                  onCheckedChange={(e) => setIsCame(!!e.checked)}
                >
                  Посетил мероприятие
                </Checkbox>
                <Checkbox
                  checked={isMerch}
                  readOnly={isMerch}
                  onCheckedChange={(e) => setIsMerch(!!e.checked)}
                >
                  Получил мерч
                </Checkbox>
              </VStack>
              ) : (
                <Text>Данные об участнике отсутствуют.</Text>
              )}
            </DialogBody>
            <DialogFooter>
            <DialogActionTrigger asChild>
              <Button onClick={() => handleSubmit()} variant="outline">Отметить</Button>
            </DialogActionTrigger>
            </DialogFooter>
            <DialogCloseTrigger />
          </DialogContent>
        </DialogRoot>
    </Box>
  );
};

export default ParticipantCard;
