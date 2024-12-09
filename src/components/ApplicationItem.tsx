import { Flex, Text, VStack } from '@chakra-ui/react'
import { Checkbox } from './ui/checkbox'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const ApplicationItem = (props:any) => {
  return (
    <Flex p='6' borderRadius="lg" boxShadow="md" ml="10" mr="10" w='70vw' justify='space-between'>
        <VStack spaceY='1' align='start'>
        <Text>
            <b>id: {props.props.id}</b>
        </Text>
        <Text>
            {props.props.participant.first_name} {props.props.participant?.second_name} {props.props.participant.last_name} 
        </Text>
        <Text>
            <b>Этап:</b>{props.props.event.stage.name} 
        </Text>
        </VStack>
        <Checkbox value={props.props.id}/>
    </Flex>
  )
}

export default ApplicationItem