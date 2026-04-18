import './SubmittedData.css'

function SubmittedData({ submittedData }) {
    return (
        <div className="submitted-data">
            <h2 className="submitted-data__title">Отправленные данные</h2>
            <div className="submitted-data__row">
                <span className="submitted-data__label">Имя:</span>
                <span className="submitted-data__value">{submittedData.name}</span>
            </div>
            <div className="submitted-data__row">
                <span className="submitted-data__label">Email:</span>
                <span className="submitted-data__value">{submittedData.email}</span>
            </div>
            <div className="submitted-data__row">
                <span className="submitted-data__label">Пароль:</span>
                <span className="submitted-data__value">{submittedData.password}</span>
            </div>
        </div>
    )
}

export default SubmittedData