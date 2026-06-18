type TaskProps = {
    description?: string;
};

const NewTask = ({ description = "Nenhuma descrição fornecida" }: TaskProps) => {
    return <p>Tarefa: {description}</p>
};

export default NewTask;