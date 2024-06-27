// components/CustomModal.jsx
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { closeModal, openModal, resetModal } from "@/redux/features/tabsAndModal/modalSlice";
import { useDispatch, useSelector } from 'react-redux';

const CustomModal = ({ id, triggerText, title, description, content, footer }) => {
  const dispatch = useDispatch();
  const openModalId = useSelector((state) => state.modalSlice.openModalId) || '';
  const isOpen = openModalId === id;

  const handleClose = () => {
    dispatch(closeModal());
    setTimeout(() => dispatch(resetModal()), 300); // reset modal state after a short delay
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => open ? dispatch(openModal(id)) : handleClose()}>
      <DialogTrigger onClick={() => dispatch(openModal(id))}>{triggerText}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        {content}

        {footer && <DialogFooter>
          {footer}
        </DialogFooter>}
      </DialogContent>
    </Dialog>
  );
};

export default CustomModal;
