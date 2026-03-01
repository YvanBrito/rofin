'use client'

interface ModalProps {
  showModal: boolean
  children?: React.ReactNode
  onClose?: () => void
}

export default function Modal({ showModal, onClose, children }: ModalProps) {
  const fecharModal = () => {
    if (onClose) onClose()
  }
  return (
    <>
      <div
        onClick={fecharModal}
        className={`${
          showModal ? '' : 'hidden'
        } fixed top-0 bottom-0 left-0 right-0 bg-[#0006]`}
      ></div>
      {showModal && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-10 rounded-md bg-gray-100 min-w-[300px] min-h-[150px]">
          {children}
        </div>
      )}
    </>
  )
}
