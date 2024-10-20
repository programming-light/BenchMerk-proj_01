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

const CustomModal = ({ id, triggerText, title, description, content, footer, width }) => {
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
      <div className="absolute">
        <DialogContent className={"max-w-full md:w-auto p-4 " + width} >
          <DialogHeader>
            <DialogTitle>{title}</DialogTitle>
            <DialogDescription>{description}</DialogDescription>
          </DialogHeader>
          <div className="overflow-auto">
            {content}
          </div>
          {footer && <DialogFooter>
            {footer}
          </DialogFooter>}
        </DialogContent>
      </div>
    </Dialog>
  );
};

export default CustomModal;
