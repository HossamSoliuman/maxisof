import React from 'react';
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import {faClone, faEye, faKey, faPenToSquare, faTrash} from '@fortawesome/free-solid-svg-icons';
import {placeholderText} from '../sharedMethod';

const ActionButton = (props) => {
    const {
        goToEditProduct,
        item,
        onClickDeleteModel = true,
        isDeleteMode = true,
        isEditMode = true,
        goToDetailScreen,
        isViewIcon = false,
        isPasswordShow = false,
        goToChangePassword,
        isDuplicateShow = false,
        onClickDuplicate,
    } = props;

    return (
        <>
            {isPasswordShow ? (
                <button
                    title={placeholderText("user.input.password.label")}
                    className="btn text-warning fs-3 px-1 border-0"
                    onClick={(e) => {
                        e.stopPropagation();
                        goToChangePassword(item.id);
                    }}
                >
                    <FontAwesomeIcon icon={faKey} />
                </button>
            ) : null}
            {isDuplicateShow ? (
                <button
                    title={placeholderText("user.input.duplicate.label")}
                    className="btn text-warning fs-3 px-1 border-0"
                    onClick={(e) => {
                        e.stopPropagation();
                        onClickDuplicate(item.id);
                    }}
                >
                    <FontAwesomeIcon icon={faClone} />
                </button>
            ) : null}
            {isViewIcon ?
                <button title={placeholderText('globally.view.tooltip.label')}
                        className='btn text-success fs-3 px-1 border-0'
                        onClick={(e) => {
                            e.stopPropagation();
                            goToDetailScreen(item.id)
                        }}>
                    <FontAwesomeIcon icon={faEye}/>
                </button> : null
            }
            {isEditMode && (
                <button title={placeholderText('globally.edit.tooltip.label')}
                        className='btn text-primary fs-3 px-1 border-0'
                        onClick={(e) => {
                            e.stopPropagation();
                            goToEditProduct(item);
                        }}
                >
                    <FontAwesomeIcon icon={faPenToSquare}/>
                </button>)
            }
            {isDeleteMode === false ? null :
                <button title={placeholderText('globally.delete.tooltip.label')}
                        className='btn text-danger fs-3 px-1 border-0'
                        onClick={(e) => {
                            e.stopPropagation();
                            onClickDeleteModel(item);
                        }}
                >
                    <FontAwesomeIcon icon={faTrash}/>
                </button>
            }
        </>
    )
};
export default ActionButton;
